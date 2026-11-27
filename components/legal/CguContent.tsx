"use client";

import { BackLink, PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/lib/i18n/context";

const BACK: Record<string, string> = { fr: "Retour", en: "Back", el: "Πίσω", nl: "Terug" };
const TITLE: Record<string, string> = {
  fr: "Conditions générales d'utilisation",
  en: "Terms of use",
  el: "Όροι χρήσης",
  nl: "Gebruiksvoorwaarden",
};

function FR() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Objet</h2>
        <p className="mt-2 text-text-soft">
          Kamissa est un service gratuit qui centralise la découverte d&rsquo;événements
          artistiques, la mise en relation entre artistes et une communauté locale, à Paris et à Athènes.
          L&rsquo;utilisation du site implique l&rsquo;acceptation pleine et entière des présentes conditions.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Compte</h2>
        <p className="mt-2 text-text-soft">
          La création d&rsquo;un compte est gratuite et nécessite une adresse email valide. Tu es responsable de
          la confidentialité de tes identifiants et de l&rsquo;activité effectuée depuis ton compte.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Contenu publié par les utilisateurs</h2>
        <p className="mt-2 text-text-soft">
          Tu restes seul·e responsable du contenu que tu publies (événements, boutiques, posts, portfolio,
          messages, commentaires). Ce contenu doit rester pertinent pour la communauté (art, événements, matériel,
          échanges entre artistes) et respecter la loi ainsi que les droits d&rsquo;autrui.
        </p>
        <p className="mt-2 text-text-soft">Sont notamment interdits :</p>
        <ul className="mt-2 list-disc pl-5 text-text-soft">
          <li>le spam, la publicité non sollicitée et le contenu hors sujet ;</li>
          <li>le harcèlement, les propos discriminatoires ou l&rsquo;usurpation d&rsquo;identité ;</li>
          <li>le contenu illégal ou portant atteinte aux droits d&rsquo;un tiers.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Informations reprises de sources publiques</h2>
        <p className="mt-2 text-text-soft">
          Une partie des événements, des boutiques et des journées gratuites est rassemblée par Kamissa à partir de sources publiques (sites des lieux et des organisateurs, agendas culturels, données ouvertes), dont le lien figure sur chaque fiche. Ces informations sont données à titre indicatif : dates, horaires, prix et conditions d&rsquo;accès peuvent changer, vérifie-les auprès de l&rsquo;organisateur avant de te déplacer.
        </p>
        <p className="mt-2 text-text-soft">
          Tu organises un événement ou tu tiens un lieu présent sur Kamissa et tu souhaites une correction ou un retrait ? Écris à <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a> : la demande est traitée rapidement.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Modération</h2>
        <p className="mt-2 text-text-soft">
          Les événements et boutiques soumis passent par une validation avant publication (automatique pour les
          contributeurs de confiance, manuelle sinon). Tout contenu — y compris les posts et messages — peut être
          signalé par la communauté et retiré par un modérateur en cas de non-respect de ces conditions.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Annonces et transactions entre utilisateurs</h2>
        <p className="mt-2 text-text-soft">
          Le type d&rsquo;événement « Annonce » (œuvre, matériel ou atelier à partager) permet de mettre en
          relation des utilisateurs, mais le site n&rsquo;intervient à aucun moment dans la transaction : aucun
          paiement n&rsquo;est géré, facilité ou garanti par la plateforme. Tout échange (vente, don, partage
          d&rsquo;atelier) se fait directement entre les personnes concernées, sous leur seule responsabilité.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Suspension et suppression de compte</h2>
        <p className="mt-2 text-text-soft">
          En cas de non-respect manifeste de ces conditions, un compte peut être suspendu ou supprimé. Tu peux à
          tout moment supprimer ton propre compte depuis Réglages.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Propriété de Kamissa</h2>
        <p className="mt-2 text-text-soft">
          Le nom et la marque Kamissa, le logo, le design de l&rsquo;application, ses textes et son code source appartiennent à l&rsquo;éditeur de Kamissa et sont protégés par le droit d&rsquo;auteur et le droit des marques. Toute reproduction, copie ou réutilisation, totale ou partielle, sans autorisation écrite est interdite. Les contenus publiés par les utilisateurs restent leur propriété, dans les conditions décrites plus haut.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Évolution du service</h2>
        <p className="mt-2 text-text-soft">
          Le site est un projet personnel et évolutif ; ses fonctionnalités peuvent changer. Ces conditions
          peuvent être mises à jour, la version en vigueur est toujours celle publiée sur cette page.
        </p>
      </section>
    </>
  );
}

function EN() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Purpose</h2>
        <p className="mt-2 text-text-soft">
          Kamissa is a free service that centralizes the discovery of art events,
          connects artists with each other, and hosts a local community, in Paris and Athens. Using the site
          means fully accepting these terms.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Account</h2>
        <p className="mt-2 text-text-soft">
          Creating an account is free and requires a valid email address. You are responsible for keeping your
          credentials confidential and for the activity carried out from your account.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Content published by users</h2>
        <p className="mt-2 text-text-soft">
          You remain solely responsible for the content you publish (events, shops, posts, portfolio, messages,
          comments). This content must stay relevant to the community (art, events, supplies, exchanges between
          artists) and comply with the law and the rights of others.
        </p>
        <p className="mt-2 text-text-soft">In particular, the following are prohibited:</p>
        <ul className="mt-2 list-disc pl-5 text-text-soft">
          <li>spam, unsolicited advertising, and off-topic content;</li>
          <li>harassment, discriminatory remarks, or impersonation;</li>
          <li>illegal content or content infringing on a third party&rsquo;s rights.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Information taken from public sources</h2>
        <p className="mt-2 text-text-soft">
          Some events, shops and free-entry days are gathered by Kamissa from public sources (venue and organiser websites, cultural listings, open data), linked on each listing. This information is provided for guidance only: dates, opening hours, prices and entry conditions may change, so check with the organiser before you go.
        </p>
        <p className="mt-2 text-text-soft">
          Do you organise an event or run a venue listed on Kamissa and want a correction or removal? Write to <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a> and we&rsquo;ll handle it promptly.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Moderation</h2>
        <p className="mt-2 text-text-soft">
          Submitted events and shops go through validation before publication (automatic for trusted
          contributors, manual otherwise). Any content — including posts and messages — can be reported by the
          community and removed by a moderator if it doesn&rsquo;t comply with these terms.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Listings and transactions between users</h2>
        <p className="mt-2 text-text-soft">
          The &ldquo;Listing&rdquo; event type (artwork, supplies, or a workshop spot to share) lets users connect
          with each other, but the site never takes part in the transaction: no payment is handled, facilitated,
          or guaranteed by the platform. Any exchange (sale, gift, sharing a workshop spot) happens directly
          between the people involved, at their own sole responsibility.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Suspension and account deletion</h2>
        <p className="mt-2 text-text-soft">
          In case of a clear breach of these terms, an account may be suspended or deleted. You can delete your
          own account at any time from Settings.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Ownership of Kamissa</h2>
        <p className="mt-2 text-text-soft">
          The Kamissa name and brand, logo, the app&rsquo;s design, its texts and its source code belong to the publisher of Kamissa and are protected by copyright and trademark law. Any reproduction, copying or reuse, in whole or in part, without written permission is prohibited. Content published by users remains their property, under the terms described above.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Changes to the service</h2>
        <p className="mt-2 text-text-soft">
          The site is a personal, evolving project; its features may change. These terms may be updated — the
          version in force is always the one published on this page.
        </p>
      </section>
    </>
  );
}

function NL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Doel</h2>
        <p className="mt-2 text-text-soft">
          Kamissa is een gratis dienst die het ontdekken van kunstevenementen centraliseert, kunstenaars met elkaar in contact brengt en een lokale community biedt, in Parijs en Athene. Wie de site gebruikt, aanvaardt deze voorwaarden volledig.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Account</h2>
        <p className="mt-2 text-text-soft">
          Een account aanmaken is gratis en vereist een geldig e-mailadres. Je bent verantwoordelijk voor het geheimhouden van je inloggegevens en voor de activiteit vanuit je account.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Inhoud geplaatst door gebruikers</h2>
        <p className="mt-2 text-text-soft">
          Je bent als enige verantwoordelijk voor de inhoud die je plaatst (evenementen, winkels, posts, portfolio, berichten, reacties). Deze inhoud moet relevant blijven voor de community (kunst, evenementen, materiaal, uitwisseling tussen kunstenaars) en de wet en de rechten van anderen respecteren.
        </p>
        <p className="mt-2 text-text-soft">Verboden zijn met name:</p>
        <ul className="mt-2 list-disc pl-5 text-text-soft">
          <li>spam, ongevraagde reclame en inhoud die niets met het onderwerp te maken heeft;</li>
          <li>intimidatie, discriminerende uitlatingen of identiteitsfraude;</li>
          <li>illegale inhoud of inhoud die inbreuk maakt op de rechten van derden.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Informatie uit openbare bronnen</h2>
        <p className="mt-2 text-text-soft">
          Een deel van de evenementen, winkels en gratis dagen wordt door Kamissa verzameld uit openbare bronnen (websites van locaties en organisatoren, culturele agenda&rsquo;s, open data), waarvan de link op elke pagina staat. Deze informatie is indicatief: data, openingstijden, prijzen en toegangsvoorwaarden kunnen veranderen, dus controleer ze bij de organisator voordat je gaat.
        </p>
        <p className="mt-2 text-text-soft">
          Organiseer je een evenement of beheer je een locatie die op Kamissa staat en wil je een correctie of verwijdering? Schrijf naar <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a> en we handelen het snel af.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Moderatie</h2>
        <p className="mt-2 text-text-soft">
          Ingestuurde evenementen en winkels worden vóór publicatie gecontroleerd (automatisch voor vertrouwde bijdragers, anders handmatig). Alle inhoud — ook posts en berichten — kan door de community worden gemeld en door een moderator worden verwijderd als ze niet aan deze voorwaarden voldoet.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Advertenties en transacties tussen gebruikers</h2>
        <p className="mt-2 text-text-soft">
          Met het type &ldquo;Advertentie&rdquo; (kunstwerk, materiaal of een atelierplek om te delen) kunnen gebruikers met elkaar in contact komen, maar de site neemt nooit deel aan de transactie: geen enkele betaling wordt door het platform verwerkt, gefaciliteerd of gegarandeerd. Elke uitwisseling (verkoop, schenking, delen van een atelierplek) gebeurt rechtstreeks tussen de betrokkenen, op hun eigen verantwoordelijkheid.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Opschorting en verwijdering van een account</h2>
        <p className="mt-2 text-text-soft">
          Bij een duidelijke schending van deze voorwaarden kan een account worden opgeschort of verwijderd. Je kunt je eigen account op elk moment verwijderen via Instellingen.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Eigendom van Kamissa</h2>
        <p className="mt-2 text-text-soft">
          De naam en het merk Kamissa, het logo, het ontwerp van de app, de teksten en de broncode zijn eigendom van de uitgever van Kamissa en worden beschermd door het auteursrecht en het merkenrecht. Elke gehele of gedeeltelijke reproductie, kopie of hergebruik zonder schriftelijke toestemming is verboden. Inhoud die door gebruikers wordt geplaatst, blijft hun eigendom, onder de hierboven beschreven voorwaarden.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Wijzigingen van de dienst</h2>
        <p className="mt-2 text-text-soft">
          De site is een persoonlijk project in ontwikkeling; de functies kunnen veranderen. Deze voorwaarden kunnen worden bijgewerkt — de geldende versie is altijd de versie op deze pagina.
        </p>
      </section>
    </>
  );
}

function EL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Αντικείμενο</h2>
        <p className="mt-2 text-text-soft">
          Το Kamissa είναι μια δωρεάν υπηρεσία που συγκεντρώνει την ανακάλυψη καλλιτεχνικών
          εκδηλώσεων, τη σύνδεση μεταξύ καλλιτεχνών και μια τοπική κοινότητα, στο Παρίσι και την Αθήνα. Η χρήση
          του ιστότοπου συνεπάγεται την πλήρη αποδοχή των παρόντων όρων.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Λογαριασμός</h2>
        <p className="mt-2 text-text-soft">
          Η δημιουργία λογαριασμού είναι δωρεάν και απαιτεί έγκυρη διεύθυνση email. Είσαι υπεύθυνος/η για την
          εμπιστευτικότητα των στοιχείων σύνδεσής σου και για τη δραστηριότητα που πραγματοποιείται από τον
          λογαριασμό σου.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Περιεχόμενο που δημοσιεύουν οι χρήστες</h2>
        <p className="mt-2 text-text-soft">
          Παραμένεις αποκλειστικά υπεύθυνος/η για το περιεχόμενο που δημοσιεύεις (εκδηλώσεις, καταστήματα, posts,
          portfolio, μηνύματα, σχόλια). Αυτό το περιεχόμενο πρέπει να παραμένει σχετικό με την κοινότητα (τέχνη,
          εκδηλώσεις, υλικά, ανταλλαγές μεταξύ καλλιτεχνών) και να σέβεται τον νόμο καθώς και τα δικαιώματα
          τρίτων.
        </p>
        <p className="mt-2 text-text-soft">Απαγορεύονται ιδίως:</p>
        <ul className="mt-2 list-disc pl-5 text-text-soft">
          <li>το spam, η ανεπιθύμητη διαφήμιση και το εκτός θέματος περιεχόμενο·</li>
          <li>η παρενόχληση, τα διακριτικά σχόλια ή η υποδυόμενη ταυτότητα·</li>
          <li>το παράνομο περιεχόμενο ή αυτό που προσβάλλει τα δικαιώματα τρίτων.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Πληροφορίες από δημόσιες πηγές</h2>
        <p className="mt-2 text-text-soft">
          Ένα μέρος των εκδηλώσεων, των καταστημάτων και των ημερών δωρεάν εισόδου συγκεντρώνεται από το Kamissa από δημόσιες πηγές (ιστότοποι χώρων και διοργανωτών, πολιτιστικά πρόγραμμα, ανοιχτά δεδομένα), με σύνδεσμο σε κάθε καταχώριση. Οι πληροφορίες αυτές είναι ενδεικτικές: ημερομηνίες, ωράρια, τιμές και όροι εισόδου μπορεί να αλλάξουν, επιβεβαίωσέ τα με τον διοργανωτή πριν πας.
        </p>
        <p className="mt-2 text-text-soft">
          Διοργανώνεις μια εκδήλωση ή έχεις έναν χώρο που εμφανίζεται στο Kamissa και θέλεις διόρθωση ή αφαίρεση; Γράψε στο <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>: το αίτημα θα διεκπεραιωθεί γρήγορα.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Έλεγχος περιεχομένου</h2>
        <p className="mt-2 text-text-soft">
          Οι εκδηλώσεις και τα καταστήματα που υποβάλλονται περνούν από έγκριση πριν τη δημοσίευση (αυτόματη για
          τους έμπιστους συνεισφέροντες, χειροκίνητη σε άλλη περίπτωση). Κάθε περιεχόμενο — συμπεριλαμβανομένων
          των posts και μηνυμάτων — μπορεί να αναφερθεί από την κοινότητα και να αφαιρεθεί από κάποιον
          συντονιστή σε περίπτωση μη τήρησης αυτών των όρων.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Αγγελίες και συναλλαγές μεταξύ χρηστών</h2>
        <p className="mt-2 text-text-soft">
          Ο τύπος εκδήλωσης «Αγγελία» (έργο, υλικό ή θέση σε εργαστήριο προς διαμοιρασμό) επιτρέπει τη σύνδεση
          χρηστών μεταξύ τους, αλλά ο ιστότοπος δεν εμπλέκεται σε καμία στιγμή στη συναλλαγή: καμία πληρωμή δεν
          διαχειρίζεται, διευκολύνεται ή εγγυάται από την πλατφόρμα. Κάθε ανταλλαγή (πώληση, δωρεά, διαμοιρασμός
          θέσης εργαστηρίου) πραγματοποιείται απευθείας μεταξύ των εμπλεκόμενων προσώπων, με αποκλειστική δική
          τους ευθύνη.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Αναστολή και διαγραφή λογαριασμού</h2>
        <p className="mt-2 text-text-soft">
          Σε περίπτωση εμφανούς μη τήρησης αυτών των όρων, ένας λογαριασμός μπορεί να ανασταλεί ή να διαγραφεί.
          Μπορείς ανά πάσα στιγμή να διαγράψεις τον δικό σου λογαριασμό από τις Ρυθμίσεις.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Ιδιοκτησία του Kamissa</h2>
        <p className="mt-2 text-text-soft">
          Το όνομα και το σήμα Kamissa, το λογότυπο, ο σχεδιασμός της εφαρμογής, τα κείμενά της και ο πηγαίος κώδικάς της ανήκουν στον εκδότη του Kamissa και προστατεύονται από τη νομοθεσία για την πνευματική ιδιοκτησία και τα σήματα. Απαγορεύεται κάθε αναπαραγωγή, αντιγραφή ή επαναχρησιμοποίηση, ολική ή μερική, χωρίς γραπτή άδεια. Το περιεχόμενο που δημοσιεύουν οι χρήστες παραμένει δική τους ιδιοκτησία, σύμφωνα με τους όρους που περιγράφονται παραπάνω.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Εξέλιξη της υπηρεσίας</h2>
        <p className="mt-2 text-text-soft">
          Ο ιστότοπος είναι ένα προσωπικό και εξελισσόμενο έργο· οι λειτουργίες του μπορεί να αλλάξουν. Αυτοί οι
          όροι μπορεί να ενημερώνονται· η ισχύουσα έκδοση είναι πάντα αυτή που δημοσιεύεται σε αυτή τη σελίδα.
        </p>
      </section>
    </>
  );
}

export function CguContent() {
  const { locale } = useLocale();

  return (
    <div className="pb-16">
      <PageHeader compact title={TITLE[locale]} eyebrow={<BackLink href="/">{BACK[locale]}</BackLink>} />

      <div className="mx-auto flex max-w-[1360px] flex-col px-4 pt-4 text-[15px] leading-relaxed md:px-10 [&>section]:max-w-[760px] [&>section]:border-b [&>section]:border-border [&>section]:py-6">
        {locale === "fr" && <FR />}
        {locale === "en" && <EN />}
        {locale === "el" && <EL />}
        {locale === "nl" && <NL />}
      </div>
    </div>
  );
}
