"use client";

import { BackLink, PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/lib/i18n/context";

const BACK: Record<string, string> = { fr: "Retour", en: "Back", el: "Πίσω", nl: "Terug" };
const TITLE: Record<string, string> = {
  fr: "Mentions légales",
  en: "Legal notice",
  el: "Νομική σημείωση",
  nl: "Colofon",
};

function FR() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Éditeur du site</h2>
        <p className="mt-2 text-text-soft">
          Le site Kamissa est édité à titre non professionnel, personnel et bénévole, par une
          personne physique désignée par le pseudonyme <strong className="text-foreground">Doxino</strong>.
        </p>
        <p className="mt-2 text-text-soft">
          Conformément à l&rsquo;article 6-III-2° de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
          l&rsquo;économie numérique (LCEN), l&rsquo;éditeur d&rsquo;un site à titre non professionnel peut
          conserver l&rsquo;anonymat vis-à-vis du public, à condition d&rsquo;avoir communiqué ses éléments
          d&rsquo;identification à son hébergeur. Ces éléments peuvent être communiqués à toute autorité
          judiciaire qui en ferait la demande.
        </p>
        <p className="mt-2 text-text-soft">
          Contact éditeur :{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Données</h2>
        <p className="mt-2 text-text-soft">
          Une partie des événements parisiens provient du jeu de données <a href="https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">« Que faire à Paris »</a> de la Ville de Paris, sous licence Open Database License (ODbL). Une partie des boutiques parisiennes provient de la <a href="https://opendata.apur.org/datasets/Apur::bdcom-2023" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">base des commerces parisiens (BDCOM 2023)</a> de l&rsquo;Atelier parisien d&rsquo;urbanisme (Apur), sous licence ODbL ; leurs adresses sont complétées par la <a href="https://adresse.data.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Base adresse nationale</a> (Licence Ouverte 2.0).
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Hébergement</h2>
        <p className="mt-2 text-text-soft">
          Le site est hébergé par :
          <br />
          Vercel Inc.
          <br />
          440 N Barranca Ave #4133
          <br />
          Covina, CA 91723 — États-Unis
          <br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="underline hover:text-foreground">
            vercel.com
          </a>
        </p>
        <p className="mt-2 text-text-soft">
          La base de données, l&rsquo;authentification et le stockage des fichiers sont gérés par Supabase. Voir
          la Politique de confidentialité pour le détail des sous-traitants et des données traitées.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Propriété intellectuelle</h2>
        <p className="mt-2 text-text-soft">
          La structure, le design et les textes propres au site sont la propriété de l&rsquo;éditeur, sauf
          mention contraire. Le contenu publié par les utilisateurs (événements, boutiques, posts, portfolio,
          messages) reste la propriété de leurs auteurs respectifs, qui en conservent l&rsquo;entière
          responsabilité — voir les Conditions générales d&rsquo;utilisation.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Responsabilité</h2>
        <p className="mt-2 text-text-soft">
          L&rsquo;éditeur s&rsquo;efforce d&rsquo;assurer l&rsquo;exactitude des informations diffusées sur le
          site, sans garantie. Le site repose en partie sur du contenu soumis par ses utilisateurs (événements,
          annonces, boutiques, messages) ; ce contenu fait l&rsquo;objet d&rsquo;une modération mais ne peut être
          vérifié de façon exhaustive avant publication. Voir les Conditions générales d&rsquo;utilisation pour le
          détail du fonctionnement de la modération et du signalement.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Droit applicable</h2>
        <p className="mt-2 text-text-soft">Les présentes mentions légales sont soumises au droit français.</p>
      </section>
    </>
  );
}

function EN() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Site publisher</h2>
        <p className="mt-2 text-text-soft">
          The site Kamissa is published on a non-professional, personal, voluntary
          basis by an individual identified by the pseudonym <strong className="text-foreground">Doxino</strong>.
        </p>
        <p className="mt-2 text-text-soft">
          Under Article 6-III-2° of French law no. 2004-575 of 21 June 2004 for confidence in the digital economy
          (LCEN), the publisher of a non-professional site may remain anonymous to the public, provided they have
          given their identifying details to their host. These details may be disclosed to any judicial authority
          that requests them.
        </p>
        <p className="mt-2 text-text-soft">
          Publisher contact:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Data</h2>
        <p className="mt-2 text-text-soft">
          Some Paris events come from the City of Paris dataset <a href="https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">“Que faire à Paris”</a>, under the Open Database License (ODbL). Some Paris shops come from the <a href="https://opendata.apur.org/datasets/Apur::bdcom-2023" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Paris retail database (BDCOM 2023)</a> by the Paris urban planning agency (Apur), under the ODbL; their addresses are completed with the French <a href="https://adresse.data.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Base adresse nationale</a> (Licence Ouverte 2.0).
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Hosting</h2>
        <p className="mt-2 text-text-soft">
          The site is hosted by:
          <br />
          Vercel Inc.
          <br />
          440 N Barranca Ave #4133
          <br />
          Covina, CA 91723 — United States
          <br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="underline hover:text-foreground">
            vercel.com
          </a>
        </p>
        <p className="mt-2 text-text-soft">
          The database, authentication, and file storage are managed by Supabase. See the Privacy Policy for
          details on subprocessors and the data handled.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Intellectual property</h2>
        <p className="mt-2 text-text-soft">
          The site&rsquo;s structure, design, and original text are the property of the publisher, unless stated
          otherwise. Content published by users (events, shops, posts, portfolio, messages) remains the property
          of its respective authors, who retain full responsibility for it — see the Terms of Use.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Liability</h2>
        <p className="mt-2 text-text-soft">
          The publisher strives to ensure the accuracy of the information published on the site, without
          guarantee. The site partly relies on content submitted by its users (events, listings, shops, messages);
          this content is moderated but cannot be exhaustively checked before publication. See the Terms of Use
          for details on how moderation and reporting work.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Applicable law</h2>
        <p className="mt-2 text-text-soft">This legal notice is governed by French law.</p>
      </section>
    </>
  );
}

function NL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Uitgever van de site</h2>
        <p className="mt-2 text-text-soft">
          De site Kamissa wordt op niet-professionele, persoonlijke en vrijwillige basis uitgegeven door een particulier die wordt aangeduid met het pseudoniem <strong className="text-foreground">Doxino</strong>.
        </p>
        <p className="mt-2 text-text-soft">
          Op grond van artikel 6-III-2° van de Franse wet nr. 2004-575 van 21 juni 2004 (LCEN) mag de uitgever van een niet-professionele site tegenover het publiek anoniem blijven, mits hij zijn identificatiegegevens aan zijn hostingprovider heeft verstrekt. Deze gegevens kunnen worden meegedeeld aan elke gerechtelijke autoriteit die erom verzoekt.
        </p>
        <p className="mt-2 text-text-soft">
          Contact met de uitgever:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Gegevens</h2>
        <p className="mt-2 text-text-soft">
          Een deel van de evenementen in Parijs komt uit de dataset <a href="https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">“Que faire à Paris”</a> van de Stad Parijs, onder de Open Database License (ODbL). Een deel van de winkels in Parijs komt uit de <a href="https://opendata.apur.org/datasets/Apur::bdcom-2023" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Parijse winkeldatabase (BDCOM 2023)</a> van het Atelier parisien d&rsquo;urbanisme (Apur), onder de ODbL; hun adressen worden aangevuld met de Franse <a href="https://adresse.data.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Base adresse nationale</a> (Licence Ouverte 2.0).
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Hosting</h2>
        <p className="mt-2 text-text-soft">
          De site wordt gehost door:
          <br />
          Vercel Inc.
          <br />
          440 N Barranca Ave #4133
          <br />
          Covina, CA 91723 — Verenigde Staten
          <br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="underline hover:text-foreground">
            vercel.com
          </a>
        </p>
        <p className="mt-2 text-text-soft">
          De database, de authenticatie en de bestandsopslag worden beheerd door Supabase. Zie het privacybeleid voor meer informatie over subverwerkers en de verwerkte gegevens.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Intellectueel eigendom</h2>
        <p className="mt-2 text-text-soft">
          De structuur, het ontwerp en de originele teksten van de site zijn eigendom van de uitgever, tenzij anders vermeld. Inhoud die door gebruikers wordt geplaatst (evenementen, winkels, posts, portfolio, berichten) blijft eigendom van de respectieve auteurs, die er volledig verantwoordelijk voor blijven — zie de gebruiksvoorwaarden.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Aansprakelijkheid</h2>
        <p className="mt-2 text-text-soft">
          De uitgever streeft naar juiste informatie op de site, zonder dit te kunnen garanderen. De site berust deels op inhoud die door gebruikers wordt ingestuurd (evenementen, advertenties, winkels, berichten); deze inhoud wordt gemodereerd, maar kan niet volledig worden gecontroleerd vóór publicatie. Zie de gebruiksvoorwaarden voor de werking van moderatie en meldingen.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Toepasselijk recht</h2>
        <p className="mt-2 text-text-soft">Op dit colofon is het Franse recht van toepassing.</p>
      </section>
    </>
  );
}

function EL() {
  return (
    <>
      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Εκδότης του ιστότοπου</h2>
        <p className="mt-2 text-text-soft">
          Ο ιστότοπος Kamissa εκδίδεται σε μη επαγγελματική, προσωπική και εθελοντική βάση από
          φυσικό πρόσωπο που αναφέρεται με το ψευδώνυμο <strong className="text-foreground">Doxino</strong>.
        </p>
        <p className="mt-2 text-text-soft">
          Σύμφωνα με το άρθρο 6-III-2° του γαλλικού νόμου αρ. 2004-575 της 21ης Ιουνίου 2004 για την εμπιστοσύνη
          στην ψηφιακή οικονομία (LCEN), ο εκδότης ενός ιστότοπου σε μη επαγγελματική βάση μπορεί να παραμείνει
          ανώνυμος έναντι του κοινού, υπό την προϋπόθεση ότι έχει κοινοποιήσει τα στοιχεία ταυτοποίησής του στον
          πάροχο φιλοξενίας. Αυτά τα στοιχεία μπορούν να κοινοποιηθούν σε κάθε δικαστική αρχή που τα ζητήσει.
        </p>
        <p className="mt-2 text-text-soft">
          Επικοινωνία εκδότη:{" "}
          <a href="mailto:contact@kamissa.app" className="underline hover:text-foreground">
            contact@kamissa.app
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Δεδομένα</h2>
        <p className="mt-2 text-text-soft">
          Μέρος των εκδηλώσεων του Παρισιού προέρχεται από το σύνολο δεδομένων <a href="https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">«Que faire à Paris»</a> του Δήμου Παρισίων, με άδεια Open Database License (ODbL). Μέρος των καταστημάτων του Παρισιού προέρχεται από τη <a href="https://opendata.apur.org/datasets/Apur::bdcom-2023" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">βάση εμπορικών καταστημάτων του Παρισιού (BDCOM 2023)</a> του Atelier parisien d&rsquo;urbanisme (Apur), με άδεια ODbL· οι διευθύνσεις τους συμπληρώνονται από τη <a href="https://adresse.data.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Base adresse nationale</a> (Licence Ouverte 2.0).
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Φιλοξενία</h2>
        <p className="mt-2 text-text-soft">
          Ο ιστότοπος φιλοξενείται από:
          <br />
          Vercel Inc.
          <br />
          440 N Barranca Ave #4133
          <br />
          Covina, CA 91723 — Ηνωμένες Πολιτείες
          <br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="underline hover:text-foreground">
            vercel.com
          </a>
        </p>
        <p className="mt-2 text-text-soft">
          Η βάση δεδομένων, η ταυτοποίηση χρηστών και η αποθήκευση αρχείων διαχειρίζονται από τη Supabase. Δες
          την Πολιτική Απορρήτου για λεπτομέρειες σχετικά με τους υπεργολάβους και τα δεδομένα που επεξεργάζονται.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Πνευματική ιδιοκτησία</h2>
        <p className="mt-2 text-text-soft">
          Η δομή, ο σχεδιασμός και τα πρωτότυπα κείμενα του ιστότοπου ανήκουν στον εκδότη, εκτός αν αναφέρεται
          διαφορετικά. Το περιεχόμενο που δημοσιεύουν οι χρήστες (εκδηλώσεις, καταστήματα, posts, portfolio,
          μηνύματα) παραμένει ιδιοκτησία των αντίστοιχων δημιουργών του, οι οποίοι διατηρούν την πλήρη ευθύνη —
          δες τους Όρους Χρήσης.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Ευθύνη</h2>
        <p className="mt-2 text-text-soft">
          Ο εκδότης καταβάλλει προσπάθεια για την ακρίβεια των πληροφοριών που δημοσιεύονται στον ιστότοπο, χωρίς
          εγγύηση. Ο ιστότοπος βασίζεται εν μέρει σε περιεχόμενο που υποβάλλουν οι χρήστες του (εκδηλώσεις,
          αγγελίες, καταστήματα, μηνύματα)· αυτό το περιεχόμενο υπόκειται σε έλεγχο αλλά δεν μπορεί να
          επαληθευτεί εξαντλητικά πριν από τη δημοσίευση. Δες τους Όρους Χρήσης για λεπτομέρειες σχετικά με τη
          λειτουργία του ελέγχου και της αναφοράς.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[28px] leading-tight md:text-[32px]">Εφαρμοστέο δίκαιο</h2>
        <p className="mt-2 text-text-soft">Η παρούσα νομική σημείωση διέπεται από το γαλλικό δίκαιο.</p>
      </section>
    </>
  );
}

export function MentionsLegalesContent() {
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
