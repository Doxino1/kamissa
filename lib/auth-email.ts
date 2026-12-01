import { createHmac, timingSafeEqual } from "node:crypto";
import { dictionaries, LOCALES, type Locale } from "./i18n/dictionary";

// E-mails de compte (confirmation d'inscription, mot de passe oublié)
// composés par Kamissa et non plus par les modèles du tableau de bord
// Supabase : Supabase appelle /api/auth/send-email (« Send Email Hook ») et
// les textes viennent du dictionnaire, donc une nouvelle langue y est prise
// en charge sans rien coller dans Supabase.

export interface SendEmailPayload {
  user: { email: string; user_metadata?: { langue?: string } };
  email_data: {
    token: string;
    token_hash: string;
    redirect_to: string;
    email_action_type: string;
    site_url: string;
  };
}

// Vérification « Standard Webhooks » (en-têtes webhook-id, -timestamp,
// -signature ; secret « v1,whsec_<base64> » donné par Supabase), sans
// dépendance : HMAC-SHA256 de `${id}.${timestamp}.${corps}`.
const TOLERANCE_S = 5 * 60;

export function verifyHookSignature(body: string, headers: Headers, secret: string): boolean {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const signatures = headers.get("webhook-signature");
  if (!id || !timestamp || !signatures) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > TOLERANCE_S) return false;

  const key = Buffer.from(secret.replace(/^v1,/, "").replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest();
  return signatures.split(" ").some((part) => {
    const [version, sig] = part.split(",");
    if (version !== "v1" || !sig) return false;
    const given = Buffer.from(sig, "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

function localeOf(payload: SendEmailPayload): Locale {
  const lang = payload.user.user_metadata?.langue;
  return lang && (LOCALES as string[]).includes(lang) ? (lang as Locale) : "fr";
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Même mise en page que les anciens modèles Supabase (docs/emails-supabase.md).
function layout(title: string, body: string, action: string, footer: string): string {
  return `<div style="background:#fdfcf9;padding:40px 20px;font-family:Helvetica,Arial,sans-serif;color:#12110e;">
  <div style="max-width:520px;margin:0 auto;">
    <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:30px;">Kamissa</p>
    <p style="margin:0 0 28px;font-size:0;line-height:0;">
      <span style="display:inline-block;width:8px;height:8px;background:#cb9a56;"></span>
      <span style="display:inline-block;width:8px;height:8px;background:#5f8763;margin-left:5px;"></span>
      <span style="display:inline-block;width:8px;height:8px;background:#5a7580;margin-left:5px;"></span>
    </p>
    <h1 style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:34px;line-height:1.1;">${escapeHtml(title)}</h1>
    <p style="margin:0 0 28px;font-size:15px;line-height:1.6;color:#3d3a34;">${escapeHtml(body)}</p>
    ${action}
    <p style="margin:28px 0 0;font-size:13px;line-height:1.6;color:#6e6a61;">${escapeHtml(footer)}</p>
  </div>
</div>`;
}

function button(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;padding:16px 30px;border-radius:999px;background:#12110e;color:#fdfcf9;font-size:13px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none;">${escapeHtml(label)}</a>`;
}

// Les liens passent par /auth/confirm (vérification côté serveur du jeton,
// app/auth/confirm/route.ts), comme avec les anciens modèles.
export function buildAuthEmail(payload: SendEmailPayload, siteUrl: string): { subject: string; html: string } {
  const t = dictionaries[localeOf(payload)].authEmail;
  const { email_action_type: action, token_hash: tokenHash, token } = payload.email_data;
  const confirm = (type: string, next: string) =>
    `${siteUrl}/auth/confirm?token_hash=${encodeURIComponent(tokenHash)}&type=${type}&next=${encodeURIComponent(next)}`;

  if (action === "recovery") {
    return {
      subject: t.resetSubject,
      html: layout(t.resetTitle, t.resetBody, button(confirm("recovery", "/auth/reset-password"), t.resetButton), t.resetIgnore),
    };
  }
  if (action === "signup") {
    return {
      subject: t.signupSubject,
      html: layout(t.signupTitle, t.signupBody, button(confirm("email", "/"), t.signupButton), t.signupIgnore),
    };
  }
  // Autres cas (lien magique, changement d'adresse…) : l'app ne s'en sert pas
  // aujourd'hui ; on envoie au moins le code, pour que rien ne se perde.
  const code = `<p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:34px;letter-spacing:0.2em;">${escapeHtml(token)}</p>`;
  return { subject: t.codeSubject, html: layout(t.codeSubject, t.codeBody, code, t.signupIgnore) };
}
