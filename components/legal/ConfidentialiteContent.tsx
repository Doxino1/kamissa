"use client";

import { BackLink, PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/lib/i18n/context";

const BACK: Record<string, string> = { fr: "Retour", en: "Back", el: "Πίσω", nl: "Terug", es: "Volver", de: "Zurück", it: "Indietro", pt: "Voltar" };
const TITLE: Record<string, string> = {
  fr: "Politique de confidentialité",
  en: "Privacy policy",
  el: "Πολιτική απορρήτου",
  nl: "Privacybeleid",
  es: "Política de privacidad",
  de: "Datenschutzerklärung",
  it: "Informativa sulla privacy",
  pt: "Política de privacidade",
};

function FR() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Responsable du traitement</h2>
        <p className="mt-2 text-text-soft">
          L&rsquo;éditeur du site (voir les Mentions légales) est responsable du traitement des données décrites
          ici.
          <br />
          Contact :{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Données collectées et pourquoi</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Compte et profil</strong> — email, nom, ville, discipline(s), type
            de profil, bio, langue préférée : nécessaires pour créer ton compte et te montrer un contenu pertinent
            par ville et discipline.
          </li>
          <li>
            <strong className="text-foreground">Événements sauvegardés / « je viens »</strong> — pour afficher tes
            événements dans « Mes événements » et dans le résumé hebdomadaire.
          </li>
          <li>
            <strong className="text-foreground">Contenu que tu publies</strong> — événements ou boutiques soumis,
            posts, portfolio, messages dans le groupe communautaire et leurs réponses : affichés selon les
            réglages de visibilité que tu choisis (public/privé pour le portfolio et les posts).
          </li>
          <li>
            <strong className="text-foreground">Localisation des événements et boutiques</strong> — quand une
            adresse est renseignée à la soumission, elle est transformée en coordonnées via le service gratuit
            Nominatim/OpenStreetMap, uniquement pour l&rsquo;affichage sur la carte. Il s&rsquo;agit de
            l&rsquo;adresse du lieu, jamais de ta position personnelle : le site ne fait aucune géolocalisation de
            ses utilisateurs.
          </li>
          <li>
            <strong className="text-foreground">Réseaux sociaux (optionnel)</strong> — si tu renseignes tes
            identifiants Instagram/TikTok/Twitter, ils sont affichés sur ton profil public.
          </li>
          <li>
            <strong className="text-foreground">Signalements et blocages</strong> — si tu signales ou bloques un
            autre utilisateur, ces informations sont conservées pour la modération.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Base légale</h2>
        <p className="mt-2 text-text-soft">
          Le traitement repose sur l&rsquo;exécution du service que tu utilises en créant un compte (fonctionnement
          du site, mise en relation, communauté). L&rsquo;email hebdomadaire est envoyé par défaut aux comptes
          actifs ; tu peux le désactiver à tout moment dans Réglages.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Qui a accès à ces données</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — hébergement de la base de données, de
            l&rsquo;authentification et des fichiers (images).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — envoi de l&rsquo;email hebdomadaire (reçoit ton
            adresse email et son contenu).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — hébergement du site (voir Mentions légales).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — géocodage des adresses
            d&rsquo;événements et de boutiques (reçoit uniquement l&rsquo;adresse saisie, pas de donnée
            personnelle).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Ces données ne sont ni vendues, ni utilisées à des fins publicitaires.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Durée de conservation</h2>
        <p className="mt-2 text-text-soft">
          Tes données sont conservées tant que ton compte existe. À la suppression de ton compte, ton profil et
          tout ton contenu privé (posts, portfolio, bibliothèque, messages, tags, abonnements) sont supprimés
          définitivement. Les événements que tu as publiés restent visibles (ils ont déjà été partagés avec la
          communauté) mais ne sont plus rattachés à ton compte.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Tes droits</h2>
        <p className="mt-2 text-text-soft">
          Conformément au RGPD, tu disposes d&rsquo;un droit d&rsquo;accès, de rectification, d&rsquo;effacement et
          de portabilité de tes données.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Rectification</strong> — modifie ton profil directement dans
            Réglages.
          </li>
          <li>
            <strong className="text-foreground">Portabilité</strong> — télécharge une copie de tes données au
            format JSON depuis Réglages → Télécharger mes données.
          </li>
          <li>
            <strong className="text-foreground">Effacement</strong> — supprime définitivement ton compte depuis
            Réglages → Supprimer mon compte.
          </li>
          <li>
            <strong className="text-foreground">Autre demande</strong> — écris à{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
              contact@kamissa.app
            </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function EN() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Data controller</h2>
        <p className="mt-2 text-text-soft">
          The site&rsquo;s publisher (see the Legal Notice) is responsible for the processing of the data
          described here.
          <br />
          Contact:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Data collected and why</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Account and profile</strong> — email, name, city, discipline(s),
            profile type, bio, preferred language: needed to create your account and show you relevant content by
            city and discipline.
          </li>
          <li>
            <strong className="text-foreground">Saved events / &ldquo;going&rdquo;</strong> — to show your events
            in &ldquo;My events&rdquo; and in the weekly digest.
          </li>
          <li>
            <strong className="text-foreground">Content you publish</strong> — submitted events or shops, posts,
            portfolio, messages in the community group and their replies: shown according to the visibility
            settings you choose (public/private for portfolio and posts).
          </li>
          <li>
            <strong className="text-foreground">Location of events and shops</strong> — when an address is
            entered on submission, it&rsquo;s converted into coordinates via the free Nominatim/OpenStreetMap
            service, only for display on the map. This is the venue&rsquo;s address, never your personal
            location: the site never geolocates its users.
          </li>
          <li>
            <strong className="text-foreground">Social links (optional)</strong> — if you fill in your
            Instagram/TikTok/Twitter handles, they&rsquo;re shown on your public profile.
          </li>
          <li>
            <strong className="text-foreground">Reports and blocks</strong> — if you report or block another user,
            that information is kept for moderation.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Legal basis</h2>
        <p className="mt-2 text-text-soft">
          Processing is based on performing the service you use by creating an account (running the site,
          matching, community). The weekly email is sent by default to active accounts; you can turn it off at
          any time in Settings.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Who has access to this data</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — hosts the database, authentication, and files
            (images).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — sends the weekly email (receives your email
            address and its content).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — hosts the site (see Legal Notice).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — geocodes event and shop
            addresses (only receives the address entered, no personal data).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">This data is never sold or used for advertising.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Retention period</h2>
        <p className="mt-2 text-text-soft">
          Your data is kept for as long as your account exists. When you delete your account, your profile and
          all your private content (posts, portfolio, library, messages, tags, follows) are permanently deleted.
          Events you&rsquo;ve published stay visible (they&rsquo;ve already been shared with the community) but
          are no longer linked to your account.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Your rights</h2>
        <p className="mt-2 text-text-soft">
          Under the GDPR, you have the right to access, rectify, erase, and port your data.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Rectification</strong> — edit your profile directly in Settings.
          </li>
          <li>
            <strong className="text-foreground">Portability</strong> — download a copy of your data in JSON format
            from Settings → Download my data.
          </li>
          <li>
            <strong className="text-foreground">Erasure</strong> — permanently delete your account from Settings
            → Delete my account.
          </li>
          <li>
            <strong className="text-foreground">Other request</strong> — write to{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
              contact@kamissa.app
            </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function NL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Verwerkingsverantwoordelijke</h2>
        <p className="mt-2 text-text-soft">
          De uitgever van de site (zie het colofon) is verantwoordelijk voor de verwerking van de hier beschreven gegevens.
          <br />
          Contact:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Welke gegevens en waarom</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Account en profiel</strong> — e-mailadres, naam, stad, discipline(s), soort profiel, bio, voorkeurstaal: nodig om je account aan te maken en je relevante inhoud per stad en discipline te tonen.
          </li>
          <li>
            <strong className="text-foreground">Bewaarde evenementen / &ldquo;ik ga&rdquo;</strong> — om je evenementen te tonen in &ldquo;Mijn evenementen&rdquo; en in de wekelijkse e-mail.
          </li>
          <li>
            <strong className="text-foreground">Inhoud die je plaatst</strong> — ingestuurde evenementen of winkels, posts, portfolio, berichten in de communitygroep en de reacties daarop: getoond volgens de zichtbaarheid die je kiest (openbaar/privé voor portfolio en posts).
          </li>
          <li>
            <strong className="text-foreground">Locatie van evenementen en winkels</strong> — als er bij het insturen een adres wordt ingevuld, wordt het via de gratis dienst Nominatim/OpenStreetMap omgezet in coördinaten, alleen voor weergave op de kaart. Het gaat om het adres van de locatie, nooit om jouw persoonlijke locatie: de site bepaalt nooit de locatie van zijn gebruikers.
          </li>
          <li>
            <strong className="text-foreground">Sociale links (optioneel)</strong> — als je je Instagram-, TikTok- of Twitter-gebruikersnaam invult, wordt die op je openbare profiel getoond.
          </li>
          <li>
            <strong className="text-foreground">Meldingen en blokkeringen</strong> — als je een andere gebruiker meldt of blokkeert, wordt die informatie bewaard voor de moderatie.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Rechtsgrond</h2>
        <p className="mt-2 text-text-soft">
          De verwerking is gebaseerd op de uitvoering van de dienst die je gebruikt door een account aan te maken (werking van de site, matching, community). De wekelijkse e-mail wordt standaard naar actieve accounts gestuurd; je kunt hem op elk moment uitzetten in Instellingen.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Wie heeft toegang tot deze gegevens</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — host de database, de authenticatie en de bestanden (afbeeldingen).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — verstuurt de wekelijkse e-mail (ontvangt je e-mailadres en de inhoud ervan).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — host de site (zie het colofon).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — zet de adressen van evenementen en winkels om in coördinaten (ontvangt alleen het ingevulde adres, geen persoonsgegevens).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Deze gegevens worden nooit verkocht of voor reclame gebruikt.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Bewaartermijn</h2>
        <p className="mt-2 text-text-soft">
          Je gegevens worden bewaard zolang je account bestaat. Als je je account verwijdert, worden je profiel en al je privé-inhoud (posts, portfolio, bibliotheek, berichten, tags, volgrelaties) definitief verwijderd. Evenementen die je hebt gepubliceerd blijven zichtbaar (ze zijn al met de community gedeeld), maar zijn niet meer aan je account gekoppeld.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Je rechten</h2>
        <p className="mt-2 text-text-soft">
          Op grond van de AVG heb je recht op inzage, rectificatie, wissing en overdraagbaarheid van je gegevens.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Rectificatie</strong> — pas je profiel rechtstreeks aan in Instellingen.
          </li>
          <li>
            <strong className="text-foreground">Overdraagbaarheid</strong> — download een kopie van je gegevens in JSON-formaat via Instellingen → Mijn gegevens downloaden.
          </li>
          <li>
            <strong className="text-foreground">Wissing</strong> — verwijder je account definitief via Instellingen → Mijn account verwijderen.
          </li>
          <li>
            <strong className="text-foreground">Ander verzoek</strong> — schrijf naar{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function EL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Υπεύθυνος επεξεργασίας</h2>
        <p className="mt-2 text-text-soft">
          Ο εκδότης του ιστότοπου (δες τις Νομικές Σημειώσεις) είναι υπεύθυνος για την επεξεργασία των δεδομένων
          που περιγράφονται εδώ.
          <br />
          Επικοινωνία:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Δεδομένα που συλλέγονται και γιατί</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Λογαριασμός και προφίλ</strong> — email, όνομα, πόλη,
            ειδικότητα/ες, τύπος προφίλ, βιογραφικό, προτιμώμενη γλώσσα: απαραίτητα για τη δημιουργία του
            λογαριασμού σου και για να σου δείχνουμε σχετικό περιεχόμενο ανά πόλη και ειδικότητα.
          </li>
          <li>
            <strong className="text-foreground">Αποθηκευμένες εκδηλώσεις / «θα πάω»</strong> — για να εμφανίζονται
            οι εκδηλώσεις σου στο «Οι εκδηλώσεις μου» και στην εβδομαδιαία σύνοψη.
          </li>
          <li>
            <strong className="text-foreground">Περιεχόμενο που δημοσιεύεις</strong> — εκδηλώσεις ή καταστήματα
            που υποβάλλεις, posts, portfolio, μηνύματα στην ομάδα κοινότητας και οι απαντήσεις τους: εμφανίζονται
            ανάλογα με τις ρυθμίσεις ορατότητας που επιλέγεις (δημόσιο/ιδιωτικό για το portfolio και τα posts).
          </li>
          <li>
            <strong className="text-foreground">Τοποθεσία εκδηλώσεων και καταστημάτων</strong> — όταν καταχωρείται
            μια διεύθυνση κατά την υποβολή, μετατρέπεται σε συντεταγμένες μέσω της δωρεάν υπηρεσίας
            Nominatim/OpenStreetMap, μόνο για εμφάνιση στον χάρτη. Πρόκειται για τη διεύθυνση του χώρου, ποτέ για
            την προσωπική σου τοποθεσία: ο ιστότοπος δεν εντοπίζει ποτέ τη θέση των χρηστών του.
          </li>
          <li>
            <strong className="text-foreground">Κοινωνικά δίκτυα (προαιρετικό)</strong> — αν συμπληρώσεις τα
            στοιχεία σου στο Instagram/TikTok/Twitter, εμφανίζονται στο δημόσιο προφίλ σου.
          </li>
          <li>
            <strong className="text-foreground">Αναφορές και αποκλεισμοί</strong> — αν αναφέρεις ή αποκλείσεις
            έναν άλλο χρήστη, αυτές οι πληροφορίες διατηρούνται για τον έλεγχο περιεχομένου.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Νομική βάση</h2>
        <p className="mt-2 text-text-soft">
          Η επεξεργασία βασίζεται στην εκτέλεση της υπηρεσίας που χρησιμοποιείς δημιουργώντας λογαριασμό
          (λειτουργία του ιστότοπου, αντιστοίχιση, κοινότητα). Το εβδομαδιαίο email αποστέλλεται από προεπιλογή σε
          ενεργούς λογαριασμούς· μπορείς να το απενεργοποιήσεις ανά πάσα στιγμή από τις Ρυθμίσεις.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Ποιος έχει πρόσβαση σε αυτά τα δεδομένα</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — φιλοξενία της βάσης δεδομένων, της
            ταυτοποίησης χρηστών και των αρχείων (εικόνες).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — αποστολή του εβδομαδιαίου email (λαμβάνει τη
            διεύθυνση email σου και το περιεχόμενό του).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — φιλοξενία του ιστότοπου (δες τις Νομικές
            Σημειώσεις).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — γεωκωδικοποίηση διευθύνσεων
            εκδηλώσεων και καταστημάτων (λαμβάνει μόνο τη διεύθυνση που καταχωρήθηκε, χωρίς προσωπικά δεδομένα).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">
          Αυτά τα δεδομένα δεν πωλούνται ούτε χρησιμοποιούνται για διαφημιστικούς σκοπούς.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Διάρκεια διατήρησης</h2>
        <p className="mt-2 text-text-soft">
          Τα δεδομένα σου διατηρούνται όσο υπάρχει ο λογαριασμός σου. Με τη διαγραφή του λογαριασμού σου, το
          προφίλ σου και όλο το ιδιωτικό σου περιεχόμενο (posts, portfolio, βιβλιοθήκη, μηνύματα, ετικέτες,
          ακολουθήσεις) διαγράφονται οριστικά. Οι εκδηλώσεις που έχεις δημοσιεύσει παραμένουν ορατές (έχουν ήδη
          μοιραστεί με την κοινότητα) αλλά δεν συνδέονται πλέον με τον λογαριασμό σου.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Τα δικαιώματά σου</h2>
        <p className="mt-2 text-text-soft">
          Σύμφωνα με τον ΓΚΠΔ, έχεις δικαίωμα πρόσβασης, διόρθωσης, διαγραφής και φορητότητας των δεδομένων σου.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Διόρθωση</strong> — επεξεργάσου το προφίλ σου απευθείας στις
            Ρυθμίσεις.
          </li>
          <li>
            <strong className="text-foreground">Φορητότητα</strong> — κατέβασε αντίγραφο των δεδομένων σου σε
            μορφή JSON από Ρυθμίσεις → Λήψη των δεδομένων μου.
          </li>
          <li>
            <strong className="text-foreground">Διαγραφή</strong> — διάγραψε οριστικά τον λογαριασμό σου από
            Ρυθμίσεις → Διαγραφή λογαριασμού.
          </li>
          <li>
            <strong className="text-foreground">Άλλο αίτημα</strong> — γράψε στο{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
              contact@kamissa.app
            </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function ES() {
  return (
    <>
      <p className="border-l-2 border-foreground pl-4 text-sm text-text-soft">Traducción proporcionada a título informativo: en caso de diferencia, prevalece la versión francesa.</p>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Responsable del tratamiento</h2>
        <p className="mt-2 text-text-soft">
          El editor del sitio (ver el aviso legal) es responsable del tratamiento de los datos descritos aquí.
          <br />
          Contacto:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Datos recogidos y para qué</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Cuenta y perfil</strong> — correo, nombre, ciudad, disciplina(s), tipo de perfil, bio, idioma preferido: necesarios para crear tu cuenta y mostrarte contenido pertinente por ciudad y disciplina.
          </li>
          <li>
            <strong className="text-foreground">Eventos guardados / &ldquo;voy&rdquo;</strong> — para mostrar tus eventos en &ldquo;Mis eventos&rdquo; y en el correo semanal.
          </li>
          <li>
            <strong className="text-foreground">Contenido que publicas</strong> — eventos o tiendas propuestos, publicaciones, portafolio, mensajes en el grupo de la comunidad y sus respuestas: se muestran según la visibilidad que elijas (pública/privada para el portafolio y las publicaciones).
          </li>
          <li>
            <strong className="text-foreground">Ubicación de eventos y tiendas</strong> — cuando se indica una dirección al proponer algo, se convierte en coordenadas mediante el servicio gratuito Nominatim/OpenStreetMap, solo para mostrarla en el mapa. Es la dirección del lugar, nunca tu ubicación personal: el sitio nunca geolocaliza a sus usuarios.
          </li>
          <li>
            <strong className="text-foreground">Redes sociales (opcional)</strong> — si indicas tus usuarios de Instagram, TikTok o Twitter, se muestran en tu perfil público.
          </li>
          <li>
            <strong className="text-foreground">Denuncias y bloqueos</strong> — si denuncias o bloqueas a otro usuario, esa información se conserva para la moderación.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Base legal</h2>
        <p className="mt-2 text-text-soft">
          El tratamiento se basa en la ejecución del servicio que utilizas al crear una cuenta (funcionamiento del sitio, matching, comunidad). El correo semanal se envía por defecto a las cuentas activas; puedes desactivarlo en cualquier momento en Ajustes.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Quién tiene acceso a estos datos</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — aloja la base de datos, la autenticación y los archivos (imágenes).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — envía el correo semanal (recibe tu dirección de correo y su contenido).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — aloja el sitio (ver el aviso legal).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — convierte en coordenadas las direcciones de eventos y tiendas (solo recibe la dirección indicada, ningún dato personal).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Estos datos nunca se venden ni se usan con fines publicitarios.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Plazo de conservación</h2>
        <p className="mt-2 text-text-soft">
          Tus datos se conservan mientras exista tu cuenta. Si eliminas tu cuenta, tu perfil y todo tu contenido privado (publicaciones, portafolio, biblioteca, mensajes, etiquetas, seguimientos) se borran definitivamente. Los eventos que hayas publicado siguen visibles (ya se han compartido con la comunidad), pero dejan de estar vinculados a tu cuenta.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Tus derechos</h2>
        <p className="mt-2 text-text-soft">
          Según el RGPD, tienes derecho de acceso, rectificación, supresión y portabilidad de tus datos.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Rectificación</strong> — modifica tu perfil directamente en Ajustes.
          </li>
          <li>
            <strong className="text-foreground">Portabilidad</strong> — descarga una copia de tus datos en formato JSON desde Ajustes → Descargar mis datos.
          </li>
          <li>
            <strong className="text-foreground">Supresión</strong> — elimina tu cuenta definitivamente desde Ajustes → Eliminar mi cuenta.
          </li>
          <li>
            <strong className="text-foreground">Otra solicitud</strong> — escribe a{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function DE() {
  return (
    <>
      <p className="border-l-2 border-foreground pl-4 text-sm text-text-soft">Übersetzung zur Information: Bei Abweichungen ist die französische Fassung maßgeblich.</p>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Verantwortlicher</h2>
        <p className="mt-2 text-text-soft">
          Der Herausgeber der Website (siehe Impressum) ist für die Verarbeitung der hier beschriebenen Daten verantwortlich.
          <br />
          Kontakt:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Erhobene Daten und Zweck</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Konto und Profil</strong> — E-Mail, Name, Stadt, Disziplin(en), Profiltyp, Bio, bevorzugte Sprache: nötig, um dein Konto zu erstellen und dir passende Inhalte nach Stadt und Disziplin zu zeigen.
          </li>
          <li>
            <strong className="text-foreground">Gespeicherte Events / &ldquo;ich komme&rdquo;</strong> — um deine Events unter &ldquo;Meine Events&rdquo; und in der wöchentlichen E-Mail anzuzeigen.
          </li>
          <li>
            <strong className="text-foreground">Von dir veröffentlichte Inhalte</strong> — vorgeschlagene Events oder Läden, Beiträge, Portfolio, Nachrichten in der Community-Gruppe und Antworten darauf: angezeigt gemäß der von dir gewählten Sichtbarkeit (öffentlich/privat für Portfolio und Beiträge).
          </li>
          <li>
            <strong className="text-foreground">Standort von Events und Läden</strong> — wird beim Vorschlagen eine Adresse angegeben, wird sie über den kostenlosen Dienst Nominatim/OpenStreetMap in Koordinaten umgewandelt, nur für die Anzeige auf der Karte. Es ist die Adresse des Ortes, nie dein persönlicher Standort: Die Website ortet ihre Nutzer:innen nie.
          </li>
          <li>
            <strong className="text-foreground">Social-Media-Links (optional)</strong> — wenn du deine Instagram-, TikTok- oder Twitter-Namen angibst, werden sie in deinem öffentlichen Profil angezeigt.
          </li>
          <li>
            <strong className="text-foreground">Meldungen und Blockierungen</strong> — wenn du andere Nutzer:innen meldest oder blockierst, wird diese Information für die Moderation gespeichert.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Rechtsgrundlage</h2>
        <p className="mt-2 text-text-soft">
          Die Verarbeitung beruht auf der Erbringung des Dienstes, den du mit der Kontoerstellung nutzt (Betrieb der Website, Matching, Community). Die wöchentliche E-Mail wird standardmäßig an aktive Konten gesendet; du kannst sie jederzeit in den Einstellungen abbestellen.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Wer Zugang zu diesen Daten hat</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — hostet Datenbank, Authentifizierung und Dateien (Bilder).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — versendet die wöchentliche E-Mail (erhält deine E-Mail-Adresse und den Inhalt).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — hostet die Website (siehe Impressum).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — wandelt die Adressen von Events und Läden in Koordinaten um (erhält nur die eingegebene Adresse, keine personenbezogenen Daten).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Diese Daten werden nie verkauft oder für Werbung genutzt.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Speicherdauer</h2>
        <p className="mt-2 text-text-soft">
          Deine Daten werden gespeichert, solange dein Konto besteht. Wenn du dein Konto löschst, werden dein Profil und alle deine privaten Inhalte (Beiträge, Portfolio, Bibliothek, Nachrichten, Tags, Follows) endgültig gelöscht. Von dir veröffentlichte Events bleiben sichtbar (sie wurden bereits mit der Community geteilt), sind aber nicht mehr mit deinem Konto verknüpft.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Deine Rechte</h2>
        <p className="mt-2 text-text-soft">
          Nach der DSGVO hast du das Recht auf Auskunft, Berichtigung, Löschung und Datenübertragbarkeit.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Berichtigung</strong> — ändere dein Profil direkt in den Einstellungen.
          </li>
          <li>
            <strong className="text-foreground">Datenübertragbarkeit</strong> — lade eine Kopie deiner Daten im JSON-Format unter Einstellungen → Meine Daten herunterladen herunter.
          </li>
          <li>
            <strong className="text-foreground">Löschung</strong> — lösche dein Konto endgültig unter Einstellungen → Mein Konto löschen.
          </li>
          <li>
            <strong className="text-foreground">Andere Anfrage</strong> — schreib an{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function IT() {
  return (
    <>
      <p className="border-l-2 border-foreground pl-4 text-sm text-text-soft">Traduzione fornita a titolo informativo: in caso di differenze, fa fede la versione francese.</p>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Titolare del trattamento</h2>
        <p className="mt-2 text-text-soft">
          L&rsquo;editore del sito (vedi le note legali) è responsabile del trattamento dei dati qui descritti.
          <br />
          Contatto:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Dati raccolti e perché</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Account e profilo</strong> — email, nome, città, disciplina/e, tipo di profilo, bio, lingua preferita: necessari per creare il tuo account e mostrarti contenuti pertinenti per città e disciplina.
          </li>
          <li>
            <strong className="text-foreground">Eventi salvati / &ldquo;ci vado&rdquo;</strong> — per mostrare i tuoi eventi in &ldquo;I miei eventi&rdquo; e nell&rsquo;email settimanale.
          </li>
          <li>
            <strong className="text-foreground">Contenuti che pubblichi</strong> — eventi o negozi proposti, post, portfolio, messaggi nel gruppo della community e relative risposte: mostrati secondo la visibilità che scegli (pubblico/privato per portfolio e post).
          </li>
          <li>
            <strong className="text-foreground">Posizione di eventi e negozi</strong> — quando un indirizzo viene indicato nella proposta, è convertito in coordinate tramite il servizio gratuito Nominatim/OpenStreetMap, solo per mostrarlo sulla mappa. È l&rsquo;indirizzo del luogo, mai la tua posizione personale: il sito non geolocalizza mai i suoi utenti.
          </li>
          <li>
            <strong className="text-foreground">Link social (facoltativi)</strong> — se indichi i tuoi nomi utente di Instagram, TikTok o Twitter, sono mostrati sul tuo profilo pubblico.
          </li>
          <li>
            <strong className="text-foreground">Segnalazioni e blocchi</strong> — se segnali o blocchi un altro utente, questa informazione è conservata per la moderazione.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Base giuridica</h2>
        <p className="mt-2 text-text-soft">
          Il trattamento si basa sull&rsquo;esecuzione del servizio che utilizzi creando un account (funzionamento del sito, matching, community). L&rsquo;email settimanale è inviata per impostazione predefinita agli account attivi; puoi disattivarla in qualsiasi momento dalle Impostazioni.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Chi ha accesso a questi dati</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — ospita il database, l&rsquo;autenticazione e i file (immagini).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — invia l&rsquo;email settimanale (riceve il tuo indirizzo email e il contenuto).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — ospita il sito (vedi le note legali).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — converte in coordinate gli indirizzi di eventi e negozi (riceve solo l&rsquo;indirizzo inserito, nessun dato personale).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Questi dati non vengono mai venduti né usati a fini pubblicitari.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Periodo di conservazione</h2>
        <p className="mt-2 text-text-soft">
          I tuoi dati sono conservati finché esiste il tuo account. Se elimini il tuo account, il tuo profilo e tutti i tuoi contenuti privati (post, portfolio, biblioteca, messaggi, tag, follow) vengono cancellati definitivamente. Gli eventi che hai pubblicato restano visibili (sono già stati condivisi con la community), ma non sono più collegati al tuo account.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">I tuoi diritti</h2>
        <p className="mt-2 text-text-soft">
          Ai sensi del GDPR, hai diritto di accesso, rettifica, cancellazione e portabilità dei tuoi dati.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Rettifica</strong> — modifica il tuo profilo direttamente dalle Impostazioni.
          </li>
          <li>
            <strong className="text-foreground">Portabilità</strong> — scarica una copia dei tuoi dati in formato JSON da Impostazioni → Scarica i miei dati.
          </li>
          <li>
            <strong className="text-foreground">Cancellazione</strong> — elimina definitivamente il tuo account da Impostazioni → Elimina il mio account.
          </li>
          <li>
            <strong className="text-foreground">Altra richiesta</strong> — scrivi a{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

function PT() {
  return (
    <>
      <p className="border-l-2 border-foreground pl-4 text-sm text-text-soft">Tradução fornecida a título informativo: em caso de divergência, prevalece a versão francesa.</p>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Responsável pelo tratamento</h2>
        <p className="mt-2 text-text-soft">
          O editor do site (ver o aviso legal) é responsável pelo tratamento dos dados aqui descritos.
          <br />
          Contacto:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Dados recolhidos e porquê</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Conta e perfil</strong> — email, nome, cidade, disciplina(s), tipo de perfil, bio, idioma preferido: necessários para criar a tua conta e mostrar-te conteúdos relevantes por cidade e disciplina.
          </li>
          <li>
            <strong className="text-foreground">Eventos guardados / &ldquo;vou&rdquo;</strong> — para mostrar os teus eventos em &ldquo;Os meus eventos&rdquo; e no email semanal.
          </li>
          <li>
            <strong className="text-foreground">Conteúdos que publicas</strong> — eventos ou lojas propostos, publicações, portefólio, mensagens no grupo da comunidade e respetivas respostas: mostrados de acordo com a visibilidade que escolheres (público/privado para o portefólio e as publicações).
          </li>
          <li>
            <strong className="text-foreground">Localização de eventos e lojas</strong> — quando é indicada uma morada numa proposta, é convertida em coordenadas através do serviço gratuito Nominatim/OpenStreetMap, apenas para a mostrar no mapa. É a morada do local, nunca a tua localização pessoal: o site nunca geolocaliza os seus utilizadores.
          </li>
          <li>
            <strong className="text-foreground">Redes sociais (opcional)</strong> — se indicares os teus nomes de utilizador do Instagram, TikTok ou Twitter, são mostrados no teu perfil público.
          </li>
          <li>
            <strong className="text-foreground">Denúncias e bloqueios</strong> — se denunciares ou bloqueares outro utilizador, essa informação é guardada para a moderação.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Fundamento jurídico</h2>
        <p className="mt-2 text-text-soft">
          O tratamento baseia-se na execução do serviço que utilizas ao criar uma conta (funcionamento do site, matching, comunidade). O email semanal é enviado por defeito às contas ativas; podes desativá-lo a qualquer momento nas Definições.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Quem tem acesso a estes dados</h2>
        <ul className="mt-2 flex flex-col gap-2 text-text-soft">
          <li>
            <strong className="text-foreground">Supabase</strong> — aloja a base de dados, a autenticação e os ficheiros (imagens).
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — envia o email semanal (recebe o teu endereço de email e o conteúdo).
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — aloja o site (ver o aviso legal).
          </li>
          <li>
            <strong className="text-foreground">Nominatim / OpenStreetMap</strong> — converte em coordenadas as moradas de eventos e lojas (recebe apenas a morada indicada, nenhum dado pessoal).
          </li>
        </ul>
        <p className="mt-2 text-text-soft">Estes dados nunca são vendidos nem usados para publicidade.</p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Prazo de conservação</h2>
        <p className="mt-2 text-text-soft">
          Os teus dados são guardados enquanto a tua conta existir. Se eliminares a tua conta, o teu perfil e todos os teus conteúdos privados (publicações, portefólio, biblioteca, mensagens, etiquetas, seguimentos) são apagados definitivamente. Os eventos que publicaste continuam visíveis (já foram partilhados com a comunidade), mas deixam de estar associados à tua conta.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Os teus direitos</h2>
        <p className="mt-2 text-text-soft">
          Ao abrigo do RGPD, tens direito de acesso, retificação, apagamento e portabilidade dos teus dados.
        </p>
        <ul className="mt-2 flex flex-col gap-1 text-text-soft">
          <li>
            <strong className="text-foreground">Retificação</strong> — altera o teu perfil diretamente nas Definições.
          </li>
          <li>
            <strong className="text-foreground">Portabilidade</strong> — descarrega uma cópia dos teus dados em formato JSON em Definições → Descarregar os meus dados.
          </li>
          <li>
            <strong className="text-foreground">Apagamento</strong> — elimina a tua conta definitivamente em Definições → Eliminar a minha conta.
          </li>
          <li>
            <strong className="text-foreground">Outro pedido</strong> — escreve para{" "}
            <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
            .
          </li>
        </ul>
      </section>
    </>
  );
}

export function ConfidentialiteContent() {
  const { locale } = useLocale();

  return (
    <div className="pb-16">
      <PageHeader compact title={TITLE[locale]} eyebrow={<BackLink href="/">{BACK[locale]}</BackLink>} />

      <div className="mx-auto flex max-w-[1360px] flex-col px-4 pt-4 text-[15px] leading-relaxed md:px-10 [&>section]:max-w-[760px] [&>section]:border-b [&>section]:border-border [&>section]:py-6">
        {locale === "fr" && <FR />}
        {locale === "en" && <EN />}
        {locale === "el" && <EL />}
        {locale === "nl" && <NL />}
        {locale === "es" && <ES />}
        {locale === "de" && <DE />}
        {locale === "it" && <IT />}
        {locale === "pt" && <PT />}
      </div>
    </div>
  );
}
