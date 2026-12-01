import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { buildAuthEmail, verifyHookSignature, type SendEmailPayload } from "@/lib/auth-email";

// « Send Email Hook » de Supabase (Authentication → Hooks) : Supabase appelle
// cette route au lieu d'envoyer lui-même ses e-mails de compte. Refuse tout
// appel dont la signature ne correspond pas à SEND_EMAIL_HOOK_SECRET.
function hookError(status: number, message: string) {
  return NextResponse.json({ error: { http_code: status, message } }, { status });
}

export async function POST(req: NextRequest) {
  const secret = process.env.SEND_EMAIL_HOOK_SECRET;
  const apiKey = process.env.RESEND_API_KEY;
  if (!secret || !apiKey) return hookError(500, "Hook non configuré");

  const body = await req.text();
  if (!verifyHookSignature(body, req.headers, secret)) return hookError(401, "Signature invalide");

  let payload: SendEmailPayload;
  try {
    payload = JSON.parse(body) as SendEmailPayload;
  } catch {
    return hookError(400, "Corps illisible");
  }
  if (!payload.user?.email || !payload.email_data?.email_action_type) return hookError(400, "Champs manquants");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kamissa.app";
  const { subject, html } = buildAuthEmail(payload, siteUrl.replace(/\/+$/, ""));
  const from = `Kamissa <${process.env.RESEND_FROM_EMAIL ?? "no-reply@kamissa.app"}>`;

  const { error } = await new Resend(apiKey).emails.send({ from, to: [payload.user.email], subject, html });
  if (error) return hookError(500, error.message);

  return NextResponse.json({});
}
