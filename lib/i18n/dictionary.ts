import type {
  AnnouncementSubtype,
  CoutType,
  EventType,
  MatchingTag,
  ProfileType,
  Ville,
} from "../types.ts";

export type Locale = "fr" | "en" | "el" | "nl";

export const LOCALES: Locale[] = ["fr", "en", "el", "nl"];

export const LOCALE_LABELS: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  el: "EL",
  nl: "NL",
};

export interface Dictionary {
  villeLabels: Record<Ville, string>;
  eventTypeLabels: Record<EventType, string>;
  announcementSubtypeLabels: Record<AnnouncementSubtype, string>;
  profileTypeLabels: Record<ProfileType, string>;
  matchingTagLabels: Record<MatchingTag, string>;
  disciplineLabels: Record<string, string>;
  coutLabels: Record<CoutType, string>;

  nav: {
    evenements: string;
    matching: string;
    communaute: string;
    profil: string;
    moderation: string;
    connexion: string;
    deconnexion: string;
  };

  common: {
    loading: string;
    save: string;
    cancel: string;
    delete: string;
    profileNotFound: string;
    imageUnsupported: string;
    imageTooLarge: string;
    videoUnsupported: string;
    videoTooLarge: string;
    public: string;
    prive: string;
    loadMore: string;
    share: string;
    allCities: string;
  };

  shareMenu: {
    label: string;
    copyLink: string;
    email: string;
    more: string;
  };

  toast: {
    linkCopied: string;
    eventAdded: string;
    shopAdded: string;
  };

  profileBanner: {
    message: string;
    cta: string;
  };

  notifications: {
    title: string;
    empty: string;
    markAllRead: string;
    typeFollower: (nom: string) => string;
    typeMatch: (nom: string) => string;
    typeComment: (nom: string) => string;
    prefsTitle: string;
    prefsFollowers: string;
    prefsMatching: string;
    prefsComments: string;
  };

  modal: {
    addEventTitle: string;
    addShopTitle: string;
    close: string;
  };

  evenements: {
    tabTous: string;
    tabMes: string;
    tabCarte: string;
    proposer: string;
    searchPlaceholder: string;
    filtersButton: string;
    tousTypes: string;
    toutesDisciplines: string;
    tousCouts: string;
    loadError: (message: string) => string;
    noResults: string;
    loginToSee: string;
    loginLink: string;
    jeViens: string;
    sauvegardes: string;
    noneYet: string;
    mesSoumissions: string;
    noSubmissions: string;
    statutEnAttente: string;
    statutPublie: string;
    editLink: string;
    withdrawLink: string;
    withdrawConfirm: string;
    greeting: (hour: number, nom: string) => string;
    highlightThisWeek: (count: number, ville: string) => string;
    highlightGoing: (titre: string, date: string) => string;
    highlightMatch: string;
    tagline: string;
    until: (date: string) => string;
    greetingShort: (hour: number, nom: string) => string;
    thisWeekLabel: (count: number, ville: string) => string;
  };

  saveButtons: {
    sauvegarder: string;
    sauvegarde: string;
    jeViens: string;
    jeViensActif: string;
    loginToSave: string;
  };

  eventDetail: {
    back: string;
    loadError: (message: string) => string;
    annonceDisclaimer: string;
    addToGoogleCalendar: string;
    addToAppleCalendar: string;
    goingFollows: (names: string, count: number) => string;
  };

  auth: {
    seConnecter: string;
    sInscrire: string;
    email: string;
    motDePasse: string;
    nom: string;
    motDePasseOublie: string;
    resetInstructions: string;
    envoyerLeLien: string;
    resetEmailSent: string;
    accountCreated: string;
    accountExists: string;
    linkInvalid: string;
    resendConfirmation: string;
    resendConfirmationSent: string;
    acceptTermsPrefix: string;
    acceptTermsCgu: string;
    acceptTermsAnd: string;
    acceptTermsPrivacy: string;
  };

  resetPassword: {
    title: string;
    nouveauMotDePasse: string;
    confirmerMotDePasse: string;
    submit: string;
    mismatch: string;
  };

  profil: {
    title: string;
    nom: string;
    ville: string;
    typeProfil: string;
    disciplines: string;
    bio: string;
    jeCherche: string;
    emailContact: string;
    emailContactHint: string;
    emailContactPlaceholder: string;
    saved: string;
    save: string;
    postsLabel: string;
    followersLabel: string;
    followingLabel: string;
    postsSubtitle: string;
    portfolioSubtitle: string;
    settingsTitle: string;
    settingsLink: string;
    accountSectionTitle: string;
    contactSectionTitle: string;
    instagramLabel: string;
    tiktokLabel: string;
    twitterLabel: string;
    socialPlaceholder: string;
    languageLabel: string;
    weeklyEmailTitle: string;
    weeklyEmailToggle: string;
    legalLinksTitle: string;
    mentionsLegales: string;
    confidentialite: string;
    cgu: string;
  };

  submission: {
    title: string;
    subtitle: string;
    titre: string;
    description: string;
    lieu: string;
    heureLocale: (ville: string, tz: string) => string;
    dateFinLabel: string;
    dateFinHint: string;
    annonceDisclaimer: string;
    submitted: string;
    submittedTrusted: string;
    submit: string;
    repeatWeekly: string;
    repeatCountLabel: string;
    repeatHint: string;
    coutLabel: string;
    coutPlaceholder: string;
    coutDetailPlaceholder: string;
  };

  map: {
    noCoordinates: (count: number, kind: "events" | "shops") => string;
  };

  matching: {
    title: string;
    subtitle: string;
    needTag: string;
    noResults: string;
    contact: string;
    noContact: string;
    propose: string;
    proposed: string;
  };

  communaute: {
    title: (ville: string) => string;
    noMessages: string;
    placeholder: string;
    send: string;
    anonyme: string;
    groupNotFound: string;
    reply: string;
    replyingTo: (nom: string) => string;
    repliesToggle: (count: number) => string;
  };

  freeDays: {
    title: string;
    fromHour: (hour: number) => string;
    reservationRequired: string;
    reservationRecommended: string;
    emailSubject: (ville: string) => string;
  };

  weeklyEmail: {
    subject: (count: number, ville: string) => string;
    greeting: (nom: string) => string;
    intro: (ville: string) => string;
    communityLine: (matches: number, messages: number, ville: string) => string;
  };

  moderation: {
    title: string;
    empty: string;
    publish: string;
    reject: string;
    rejectConfirm: string;
    submittedBy: (nom: string) => string;
    loadError: (message: string) => string;
    edit: string;
    saved: string;
    editingAsModerator: string;
    source: string;
    reports: {
      title: string;
      empty: string;
      reported: string;
      by: (nom: string) => string;
      resolve: string;
    };
    shops: {
      title: string;
      empty: string;
      rejectConfirm: string;
    };
    moderators: {
      title: string;
      intro: string;
      you: string;
      searchPlaceholder: string;
      noResult: string;
      promote: string;
      demote: string;
      already: string;
      promoteConfirm: (nom: string) => string;
      demoteConfirm: (nom: string) => string;
    };
  };

  portfolio: {
    title: string;
    addTitle: string;
    addPiece: string;
    titre: string;
    technique: string;
    annee: string;
    image: string;
    add: string;
    empty: string;
    delete: string;
    private: string;
    pdfTitle: string;
    pdfHint: string;
    pdfUpload: string;
    pdfReplace: string;
    pdfRemove: string;
    pdfView: string;
    pdfInvalid: string;
    pdfTooLarge: string;
  };

  posts: {
    title: string;
    legende: string;
    media: string;
    mediaHint: string;
    videoUploading: string;
    publish: string;
    empty: string;
    comments: string;
    addComment: string;
    send: string;
    delete: string;
    private: string;
  };

  library: {
    title: string;
    subtitle: string;
    titre: string;
    contenu: string;
    image: string;
    add: string;
    empty: string;
    delete: string;
  };

  artiste: {
    directory: string;
    follow: string;
    unfollow: string;
    portfolio: string;
    posts: string;
    followers: (count: number) => string;
    following: (count: number) => string;
    notFound: string;
    verified: string;
  };

  shops: {
    title: string;
    addShop: string;
    nom: string;
    adresse: string;
    description: string;
    lien: string;
    invalidLink: string;
    add: string;
    empty: string;
    delete: string;
    tabList: string;
    tabMap: string;
    disciplineLabel: string;
    submitPending: string;
    loginToPropose: string;
    searchPlaceholder: string;
    allCategories: string;
  };

  calendar: {
    tab: string;
    today: string;
  };

  safety: {
    block: string;
    blockConfirm: string;
    blocked: string;
    unblock: string;
    report: string;
    reportTitle: string;
    reportReasonSpam: string;
    reportReasonBehavior: string;
    reportReasonImpersonation: string;
    reportReasonOther: string;
    reportDescriptionPlaceholder: string;
    reportSubmit: string;
    reportSent: string;
    cancel: string;
    blockedUsersTitle: string;
    noBlockedUsers: string;
  };

  account: {
    exportData: string;
    exportHint: string;
    exportButton: string;
    deleteAccount: string;
    deleteWarning: string;
    deleteConfirmLabel: (word: string) => string;
    deleteConfirmWord: string;
    deleteButton: string;
    deleteError: string;
  };

  onboarding: {
    stepLabel: (step: number, total: number) => string;
    back: string;
    next: string;
    skip: string;
    finish: string;
    saveError: string;
    step1Title: string;
    step1Hint: string;
    step2Title: string;
    step2Hint: string;
    step3Title: string;
    step4Title: string;
    step4Hint: string;
    step5Title: string;
    step5Intro: string;
    step5ExampleEvents: string[];
  };
}

export const fr: Dictionary = {
  villeLabels: { Paris: "Paris", Athènes: "Athènes", Amsterdam: "Amsterdam" },
  eventTypeLabels: {
    vernissage: "Vernissage",
    expo: "Exposition",
    workshop: "Workshop",
    open_call: "Open call",
    residency: "Résidence",
    annonce: "Annonce",
  },
  announcementSubtypeLabels: {
    oeuvre: "Œuvre",
    materiel: "Matériel",
    atelier: "Atelier",
  },
  profileTypeLabels: {
    artiste_pro: "Artiste professionnel·le",
    amateur: "Artiste amateur",
    galerie: "Galerie",
    institution: "Institution",
    curateur: "Curateur·rice",
  },
  matchingTagLabels: {
    atelier_partage: "Atelier partagé",
    collaborations: "Collaborations",
    mentorat: "Mentorat",
  },
  disciplineLabels: {
    Peinture: "Peinture",
    Sculpture: "Sculpture",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinaire",
    Poterie: "Poterie",
    Broderie: "Broderie",
    Costumes: "Costumes",
  },
  coutLabels: {
    gratuit: "Gratuit",
    payant: "Payant",
  },
  nav: {
    evenements: "Événements",
    matching: "Matching",
    communaute: "Communauté",
    profil: "Profil",
    moderation: "Modération",
    connexion: "Connexion",
    deconnexion: "Déconnexion",
  },
  common: {
    loading: "Chargement…",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    profileNotFound: "Profil introuvable.",
    imageUnsupported: "Cette photo n'a pas pu être lue (format RAW/DNG ou non pris en charge). Choisis une photo en JPEG ou PNG, ou désactive ProRAW dans l'appareil photo de ton iPhone.",
    imageTooLarge: "Cette photo est trop lourde, même après réduction. Choisis une image plus légère.",
    videoUnsupported: "Ce format de vidéo n'est pas pris en charge. Utilise une vidéo MP4 ou MOV.",
    videoTooLarge: "Cette vidéo dépasse 30 Mo (environ 30 secondes filmées au téléphone en 1080p, 45 secondes en 720p). Raccourcis-la ou filme en 720p ou 1080p plutôt qu’en 4K.",
    public: "Public",
    prive: "Privé",
    loadMore: "Charger plus",
    share: "Partager",
    allCities: "Toutes les villes",
  },
  shareMenu: {
    label: "Partager via",
    copyLink: "Copier le lien",
    email: "E-mail",
    more: "Autres applications…",
  },
  toast: {
    linkCopied: "Lien copié ✓",
    eventAdded: "Événement ajouté ✓",
    shopAdded: "Boutique ajoutée ✓",
  },
  profileBanner: {
    message: "Complétez votre profil pour être visible dans la Communauté.",
    cta: "Compléter",
  },
  notifications: {
    title: "Notifications",
    empty: "Aucune notification pour l'instant.",
    markAllRead: "Tout marquer comme lu",
    typeFollower: (nom) => `${nom} a commencé à te suivre.`,
    typeMatch: (nom) => `${nom} te propose un échange.`,
    typeComment: (nom) => `${nom} a commenté ton post.`,
    prefsTitle: "Notifications",
    prefsFollowers: "Nouveaux abonnés",
    prefsMatching: "Suggestions de matching",
    prefsComments: "Commentaires sur mes posts",
  },
  modal: {
    addEventTitle: "Ajouter un événement",
    addShopTitle: "Ajouter une boutique",
    close: "Fermer",
  },
  evenements: {
    tabTous: "Tous",
    tabMes: "Mes événements",
    tabCarte: "Carte",
    proposer: "Ajouter un événement",
    searchPlaceholder: "Rechercher un événement…",
    filtersButton: "Filtres",
    tousTypes: "Tous types",
    toutesDisciplines: "Toutes disciplines",
    tousCouts: "Tous",
    loadError: (message) => `Petit souci pour charger les événements (${message}) — réessaie dans un instant.`,
    noResults: "Rien ne correspond à ces filtres — essaie d'en retirer un ou deux.",
    loginToSee: "pour voir tes événements.",
    loginLink: "Connecte-toi",
    jeViens: "Je viens",
    sauvegardes: "Sauvegardés",
    noneYet: "Rien par ici pour l'instant — reviens bientôt, ou sois le·la premier·ère à en ajouter un.",
    mesSoumissions: "Mes soumissions",
    noSubmissions: "Tu n'as encore rien proposé.",
    statutEnAttente: "En attente de validation",
    statutPublie: "Publié",
    editLink: "Modifier",
    withdrawLink: "Retirer",
    withdrawConfirm: "Retirer cet événement ? C'est définitif, impossible de revenir en arrière.",
    greeting: (hour, nom) => (hour < 18 ? `Bonjour ${nom} 👋` : `Bonsoir ${nom} 👋`),
    highlightThisWeek: (count, ville) => `${count} événement${count > 1 ? "s" : ""} cette semaine à ${ville}`,
    highlightGoing: (titre, date) => `Prochain événement : ${titre} · ${date}`,
    highlightMatch: "Nouvelle suggestion de matching :",
    tagline: "L'art partout, tout le temps.",
    until: (date) => `Jusqu'au ${date}`,
    greetingShort: (hour, nom) => (hour < 18 ? `Bonjour, ${nom}` : `Bonsoir, ${nom}`),
    thisWeekLabel: (count, ville) => `événement${count > 1 ? "s" : ""} cette semaine à ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Sauvegarder",
    sauvegarde: "Sauvegardé ✓",
    jeViens: "Je viens",
    jeViensActif: "Je viens ✓",
    loginToSave: "Connecte-toi pour sauvegarder",
  },
  eventDetail: {
    back: "Retour aux événements",
    loadError: (message) => `Petit souci pour charger cet événement (${message}) — réessaie ?`,
    annonceDisclaimer:
      "Annonce entre particuliers : la transaction se fait directement avec la personne, en dehors de l'application.",
    addToGoogleCalendar: "Google Agenda",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names} — ${count > 1 ? "abonnements que tu suis" : "abonnement que tu suis"} y ${count > 1 ? "vont" : "va"}.`,
  },
  auth: {
    seConnecter: "Se connecter",
    sInscrire: "S'inscrire",
    email: "Email",
    motDePasse: "Mot de passe",
    nom: "Nom",
    motDePasseOublie: "Mot de passe oublié ?",
    resetInstructions: "Indique ton email, on t'envoie un lien pour choisir un nouveau mot de passe.",
    envoyerLeLien: "Envoyer le lien",
    resetEmailSent: "Si un compte existe pour cette adresse, un lien de réinitialisation vient d'être envoyé.",
    accountCreated: "Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse avant de te connecter.",
    accountExists: "Un compte existe déjà avec cet email. Connecte-toi, ou clique sur « Mot de passe oublié ? » si tu ne t'en souviens plus.",
    linkInvalid: "Ce lien a expiré ou a déjà été utilisé. Redemande un email : clique sur « Mot de passe oublié ? » ou réessaie de t'inscrire.",
    resendConfirmation: "Tu n'as pas reçu l'email ?",
    resendConfirmationSent: "Email de confirmation renvoyé — vérifie ta boîte mail.",
    acceptTermsPrefix: "J'accepte les ",
    acceptTermsCgu: "CGU",
    acceptTermsAnd: " et la ",
    acceptTermsPrivacy: "Politique de confidentialité",
  },
  resetPassword: {
    title: "Nouveau mot de passe",
    nouveauMotDePasse: "Nouveau mot de passe",
    confirmerMotDePasse: "Confirmer le mot de passe",
    submit: "Enregistrer le mot de passe",
    mismatch: "Les deux mots de passe ne correspondent pas, réessaie.",
  },
  profil: {
    title: "Mon profil",
    nom: "Nom",
    ville: "Ville",
    typeProfil: "Type de profil",
    disciplines: "Disciplines",
    bio: "Bio",
    jeCherche: "Je cherche",
    emailContact: "Email de contact",
    emailContactHint: "(optionnel, visible des autres artistes)",
    emailContactPlaceholder: "Laisse vide pour ne pas être contactable",
    saved: "Enregistré. Ton profil est à jour.",
    save: "Enregistrer",
    postsLabel: "Posts",
    followersLabel: "Abonnés",
    followingLabel: "Abonnements",
    postsSubtitle: "Ce que tu partages au fil de l'eau",
    portfolioSubtitle: "Ta sélection de travail, vitrine pro",
    settingsTitle: "Paramètres du profil",
    settingsLink: "Réglages",
    accountSectionTitle: "Compte",
    contactSectionTitle: "Contact",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "nom d'utilisateur, sans le @",
    languageLabel: "Langue",
    weeklyEmailTitle: "Ton email hebdomadaire",
    weeklyEmailToggle: "Recevoir l'email hebdomadaire",
    legalLinksTitle: "Informations légales",
    mentionsLegales: "Mentions légales",
    confidentialite: "Politique de confidentialité",
    cgu: "Conditions générales d'utilisation",
  },
  submission: {
    title: "Proposer un événement",
    subtitle: "Ta soumission sera relue avant publication dans le flux.",
    titre: "Titre",
    description: "Description",
    lieu: "Lieu",
    heureLocale: (ville, tz) => `Heure locale à ${ville} (${tz}).`,
    dateFinLabel: "Date de fin (facultatif)",
    dateFinHint: "L'exposition reste visible jusqu'à cette date.",
    annonceDisclaimer:
      "La transaction (paiement, échange) se fait directement entre vous, en dehors de l'application — on ne s'en occupe pas.",
    submitted: "Envoyé ! On le relit vite fait avant de le publier dans le flux.",
    submittedTrusted: "Publié directement — tes soumissions précédentes t'ont valu la confiance de la maison.",
    submit: "Soumettre",
    repeatWeekly: "Répéter chaque semaine",
    repeatCountLabel: "Nombre d'occurrences (dont celle-ci)",
    repeatHint: "Chaque occurrence est soumise à validation séparément.",
    coutLabel: "Coût",
    coutPlaceholder: "— Choisis —",
    coutDetailPlaceholder: "Détail (optionnel) — ex : 50€ de frais de dossier",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? "boutique" : "événement";
      const pronomSingulier = kind === "shops" ? "la" : "le";
      return count > 1
        ? `${count} ${nom}s sans localisation précise — retrouve-les dans la liste.`
        : `${count} ${nom} sans localisation précise — retrouve-${pronomSingulier} dans la liste.`;
    },
  },
  matching: {
    title: "Suggestions de matching",
    subtitle: "Même ville, discipline en commun, et un tag « je cherche » partagé.",
    needTag: "Ajoute au moins un tag « je cherche » sur ton profil pour voir des suggestions.",
    noResults: "Personne à te proposer pour l'instant — reviens bientôt.",
    contact: "Contacter",
    noContact: "Pas de contact renseigné",
    propose: "Proposer un échange",
    proposed: "Échange proposé",
  },
  communaute: {
    title: (ville) => `Communauté ${ville}`,
    noMessages: "Aucun message pour l'instant — lance la discussion.",
    placeholder: "Écrire un message…",
    send: "Envoyer",
    anonyme: "Anonyme",
    groupNotFound: "Groupe introuvable pour cette ville.",
    reply: "Répondre",
    replyingTo: (nom) => `Réponse à ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} réponses` : `${count} réponse`),
  },
  freeDays: {
    title: "Entrée gratuite cette semaine",
    fromHour: (hour) => `à partir de ${hour} h`,
    reservationRequired: "réservation obligatoire",
    reservationRecommended: "réservation conseillée",
    emailSubject: (ville) => `Entrée gratuite à ${ville} cette semaine — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} événement${count > 1 ? "s" : ""} à ${ville} cette semaine — Kamissa`,
    greeting: (nom) => `Bonjour ${nom},`,
    intro: (ville) => `Voici les événements à ${ville} pour les 7 prochains jours :`,
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(
          `${matches} nouvelle${matches > 1 ? "s" : ""} correspondance${matches > 1 ? "s" : ""} avec ce que tu cherches`
        );
      }
      if (messages > 0) {
        parts.push(`${messages} nouveau${messages > 1 ? "x" : ""} message${messages > 1 ? "s" : ""} dans le groupe ${ville}`);
      }
      return parts.join(" et ");
    },
  },
  moderation: {
    title: "Modération",
    empty: "Aucun événement en attente.",
    publish: "Publier",
    reject: "Rejeter",
    rejectConfirm: "Rejeter et supprimer cet événement ? Impossible de revenir en arrière.",
    submittedBy: (nom) => `Soumis par ${nom}`,
    loadError: (message) => `Petit souci pour charger les soumissions (${message}).`,
    edit: "Modifier",
    saved: "Modifications enregistrées.",
    editingAsModerator: "Tu modifies cet événement en tant que modérateur : il garde son statut actuel.",
    source: "Source",
    reports: {
      title: "Signalements",
      empty: "Aucun signalement.",
      reported: "Profil signalé",
      by: (nom) => `par ${nom}`,
      resolve: "Marquer comme traité",
    },
    shops: {
      title: "Boutiques en attente",
      empty: "Aucune boutique en attente.",
      rejectConfirm: "Rejeter et supprimer cette boutique ? Impossible de revenir en arrière.",
    },
    moderators: {
      title: "Modérateurs",
      intro: "Un modérateur valide les événements et les boutiques, lit les signalements et peut nommer d’autres modérateurs.",
      you: "(toi)",
      searchPlaceholder: "Chercher un membre par son nom",
      noResult: "Aucun membre trouvé.",
      promote: "Nommer modérateur",
      demote: "Retirer",
      already: "Déjà modérateur",
      promoteConfirm: (nom: string) => `Nommer ${nom} modérateur ? Il ou elle pourra publier, refuser et nommer d’autres modérateurs.`,
      demoteConfirm: (nom: string) => `Retirer le rôle de modérateur à ${nom} ?`,
    },
  },
  portfolio: {
    title: "Mon portfolio",
    addTitle: "Ajouter une œuvre",
    addPiece: "Ajouter une pièce",
    titre: "Titre",
    technique: "Technique",
    annee: "Année",
    image: "Image",
    add: "Ajouter",
    empty: "Ton portfolio est vide — ajoute ta première pièce.",
    delete: "Supprimer",
    private: "Portfolio privé",
    pdfTitle: "Portfolio complet (PDF)",
    pdfHint: "Tu as déjà un portfolio mis en page ? Joins-le en PDF (20 Mo max). Il suit le réglage public / privé de ton portfolio.",
    pdfUpload: "Envoyer un PDF",
    pdfReplace: "Remplacer",
    pdfRemove: "Retirer",
    pdfView: "Voir le portfolio (PDF)",
    pdfInvalid: "Ce fichier n'est pas un PDF.",
    pdfTooLarge: "Ce PDF dépasse 20 Mo. Exporte-le en qualité « écran » ou « web » pour l'alléger.",
  },
  posts: {
    title: "Mes posts",
    legende: "Légende",
    media: "Photo ou vidéo",
    mediaHint: "Vidéo : MP4 ou MOV, 30 Mo maximum (environ 30 à 45 secondes).",
    videoUploading: "Envoi de la vidéo : garde cette page ouverte.",
    publish: "Publier",
    empty: "Rien à montrer pour l'instant — poste ta première photo.",
    comments: "Commentaires",
    addComment: "Écrire un commentaire…",
    send: "Envoyer",
    delete: "Supprimer",
    private: "Posts privés",
  },
  library: {
    title: "Bibliothèque privée",
    subtitle: "Ton espace perso, jamais partagé.",
    titre: "Titre",
    contenu: "Contenu",
    image: "Image",
    add: "Ajouter",
    empty: "Ta bibliothèque est vide — garde ici ce que tu veux, rien que pour toi.",
    delete: "Supprimer",
  },
  artiste: {
    directory: "Artistes",
    follow: "Suivre",
    unfollow: "Ne plus suivre",
    portfolio: "Portfolio",
    posts: "Posts",
    followers: (count) => `${count} abonné${count > 1 ? "s" : ""}`,
    following: (count) => `${count} abonnement${count > 1 ? "s" : ""}`,
    notFound: "Profil introuvable.",
    verified: "Compte vérifié",
  },
  shops: {
    title: "Boutiques de matériel",
    addShop: "Ajouter une boutique",
    nom: "Nom",
    adresse: "Adresse",
    description: "Description",
    lien: "Lien",
    invalidLink: "Ce lien n’est pas une adresse web valide (exemple : https://boutique.fr).",
    add: "Ajouter",
    empty: "Aucune boutique par ici pour l'instant.",
    delete: "Supprimer",
    tabList: "Liste",
    tabMap: "Carte",
    disciplineLabel: "Discipline",
    submitPending: "Merci ! Ta boutique sera visible après validation par un modérateur.",
    loginToPropose: "pour proposer une boutique.",
    searchPlaceholder: "Rechercher une boutique…",
    allCategories: "Toutes catégories",
  },
  calendar: {
    tab: "Calendrier",
    today: "Aujourd'hui",
  },
  safety: {
    block: "Bloquer",
    blockConfirm: "Bloquer cette personne ? Tu ne verras plus son profil ni son contenu, et elle ne pourra plus te contacter.",
    blocked: "Bloqué",
    unblock: "Débloquer",
    report: "Signaler",
    reportTitle: "Signaler",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Comportement inapproprié",
    reportReasonImpersonation: "Usurpation d'identité",
    reportReasonOther: "Autre",
    reportDescriptionPlaceholder: "Détails (optionnel)",
    reportSubmit: "Envoyer le signalement",
    reportSent: "Signalement envoyé, merci.",
    cancel: "Annuler",
    blockedUsersTitle: "Utilisateurs bloqués",
    noBlockedUsers: "Personne de bloqué — tant mieux.",
  },
  account: {
    exportData: "Télécharger mes données",
    exportHint: "Profil, posts publiés, événements soumis et sauvegardés, au format JSON.",
    exportButton: "Télécharger",
    deleteAccount: "Supprimer mon compte",
    deleteWarning: "C'est définitif : une fois supprimées, tes données (profil, posts, portfolio, bibliothèque privée, messages) ne reviennent pas. Toujours partant·e ?",
    deleteConfirmLabel: (word) => `Tape ${word} pour confirmer`,
    deleteConfirmWord: "SUPPRIMER",
    deleteButton: "Supprimer définitivement",
    deleteError: "Ça n'a pas marché, réessaie ou contacte-nous.",
  },
  onboarding: {
    stepLabel: (step, total) => `Étape ${step} sur ${total}`,
    back: "Retour",
    next: "Continuer",
    skip: "Passer",
    finish: "C'est parti",
    saveError: "Un souci est survenu, réessaie.",
    step1Title: "Quelle est ta ville principale ?",
    step1Hint: "On te montrera d'abord les événements de cette ville.",
    step2Title: "Quelles disciplines pratiques-tu ?",
    step2Hint: "Choisis-en au moins une.",
    step3Title: "Quel type de profil es-tu ?",
    step4Title: "Qu'est-ce que tu recherches ?",
    step4Hint: "Optionnel — utilisé pour te proposer des rencontres pertinentes.",
    step5Title: "Te voilà !",
    step5Intro: "Chaque semaine, tu recevras un email avec les événements à venir dans ta ville. Un peu comme ça :",
    step5ExampleEvents: [
      "Vernissage · lundi 27 juillet, 20:00 — Lignes de fuite",
      "Workshop · mercredi 29 juillet, 14:00 — Taille directe sur pierre",
      "Exposition · samedi 1 août, 11:00 — Résidences croisées",
    ],
  },
};

export const en: Dictionary = {
  villeLabels: { Paris: "Paris", Athènes: "Athens", Amsterdam: "Amsterdam" },
  eventTypeLabels: {
    vernissage: "Opening",
    expo: "Exhibition",
    workshop: "Workshop",
    open_call: "Open call",
    residency: "Residency",
    annonce: "Listing",
  },
  announcementSubtypeLabels: {
    oeuvre: "Artwork",
    materiel: "Supplies",
    atelier: "Studio",
  },
  profileTypeLabels: {
    artiste_pro: "Professional artist",
    amateur: "Amateur artist",
    galerie: "Gallery",
    institution: "Institution",
    curateur: "Curator",
  },
  matchingTagLabels: {
    atelier_partage: "Shared studio",
    collaborations: "Collaborations",
    mentorat: "Mentorship",
  },
  disciplineLabels: {
    Peinture: "Painting",
    Sculpture: "Sculpture",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinary",
    Poterie: "Pottery",
    Broderie: "Embroidery",
    Costumes: "Costumes",
  },
  coutLabels: {
    gratuit: "Free",
    payant: "Paid",
  },
  nav: {
    evenements: "Events",
    matching: "Matching",
    communaute: "Community",
    profil: "Profile",
    moderation: "Moderation",
    connexion: "Sign in",
    deconnexion: "Sign out",
  },
  common: {
    loading: "Loading…",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    profileNotFound: "Profile not found.",
    imageUnsupported: "This photo couldn't be read (RAW/DNG or unsupported format). Pick a JPEG or PNG photo, or turn off ProRAW in your iPhone camera.",
    imageTooLarge: "This photo is too large, even after resizing. Pick a lighter image.",
    videoUnsupported: "This video format isn't supported. Use an MP4 or MOV video.",
    videoTooLarge: "This video is over 30 MB (about 30 seconds filmed on a phone in 1080p, 45 seconds in 720p). Trim it or film in 720p or 1080p instead of 4K.",
    public: "Public",
    prive: "Private",
    loadMore: "Load more",
    share: "Share",
    allCities: "All cities",
  },
  shareMenu: {
    label: "Share via",
    copyLink: "Copy link",
    email: "Email",
    more: "More apps…",
  },
  toast: {
    linkCopied: "Link copied ✓",
    eventAdded: "Event added ✓",
    shopAdded: "Shop added ✓",
  },
  profileBanner: {
    message: "Complete your profile to be visible in the Community.",
    cta: "Complete",
  },
  notifications: {
    title: "Notifications",
    empty: "No notifications yet.",
    markAllRead: "Mark all as read",
    typeFollower: (nom) => `${nom} started following you.`,
    typeMatch: (nom) => `${nom} proposed an exchange.`,
    typeComment: (nom) => `${nom} commented on your post.`,
    prefsTitle: "Notifications",
    prefsFollowers: "New followers",
    prefsMatching: "Matching suggestions",
    prefsComments: "Comments on my posts",
  },
  modal: {
    addEventTitle: "Add an event",
    addShopTitle: "Add a shop",
    close: "Close",
  },
  evenements: {
    tabTous: "All",
    tabMes: "My events",
    tabCarte: "Map",
    proposer: "Add event",
    searchPlaceholder: "Search an event…",
    filtersButton: "Filters",
    tousTypes: "All types",
    toutesDisciplines: "All disciplines",
    tousCouts: "All",
    loadError: (message) => `Trouble loading events (${message}) — try again in a moment.`,
    noResults: "Nothing matches these filters — try dropping one or two.",
    loginToSee: "to see your events.",
    loginLink: "Sign in",
    jeViens: "Going",
    sauvegardes: "Saved",
    noneYet: "Nothing here yet — check back soon, or be the first to add one.",
    mesSoumissions: "My submissions",
    noSubmissions: "You haven't submitted anything yet.",
    statutEnAttente: "Pending review",
    statutPublie: "Published",
    editLink: "Edit",
    withdrawLink: "Withdraw",
    withdrawConfirm: "Withdraw this event? This can't be undone.",
    greeting: (hour, nom) =>
      hour < 12 ? `Good morning, ${nom} 👋` : hour < 18 ? `Good afternoon, ${nom} 👋` : `Good evening, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} event${count > 1 ? "s" : ""} this week in ${ville}`,
    highlightGoing: (titre, date) => `Next event: ${titre} · ${date}`,
    highlightMatch: "New matching suggestion:",
    tagline: "Art everywhere, all the time.",
    until: (date) => `Until ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Good morning, ${nom}` : hour < 18 ? `Good afternoon, ${nom}` : `Good evening, ${nom}`),
    thisWeekLabel: (count, ville) => `event${count > 1 ? "s" : ""} this week in ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Save",
    sauvegarde: "Saved ✓",
    jeViens: "Going",
    jeViensActif: "Going ✓",
    loginToSave: "Sign in to save",
  },
  eventDetail: {
    back: "Back to events",
    loadError: (message) => `Trouble loading this event (${message}) — try again?`,
    annonceDisclaimer:
      "Listing between individuals: the transaction happens directly with the person, outside the app.",
    addToGoogleCalendar: "Google Calendar",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names} — ${count > 1 ? "people you follow are" : "person you follow is"} going.`,
  },
  auth: {
    seConnecter: "Sign in",
    sInscrire: "Sign up",
    email: "Email",
    motDePasse: "Password",
    nom: "Name",
    motDePasseOublie: "Forgot password?",
    resetInstructions: "Enter your email, we'll send you a link to choose a new password.",
    envoyerLeLien: "Send link",
    resetEmailSent: "If an account exists for this address, a reset link was just sent.",
    accountCreated: "Account created! Check your inbox to confirm your address before signing in.",
    accountExists: "An account already exists with this email. Sign in, or click “Forgot password?” if you don't remember it.",
    linkInvalid: "This link has expired or has already been used. Request a new email: click “Forgot password?” or try signing up again.",
    resendConfirmation: "Didn't get the email?",
    resendConfirmationSent: "Confirmation email resent — check your inbox.",
    acceptTermsPrefix: "I accept the ",
    acceptTermsCgu: "Terms of Use",
    acceptTermsAnd: " and the ",
    acceptTermsPrivacy: "Privacy Policy",
  },
  resetPassword: {
    title: "New password",
    nouveauMotDePasse: "New password",
    confirmerMotDePasse: "Confirm password",
    submit: "Save password",
    mismatch: "Those passwords don't match — try again.",
  },
  profil: {
    title: "My profile",
    nom: "Name",
    ville: "City",
    typeProfil: "Profile type",
    disciplines: "Disciplines",
    bio: "Bio",
    jeCherche: "Looking for",
    emailContact: "Contact email",
    emailContactHint: "(optional, visible to other artists)",
    emailContactPlaceholder: "Leave blank to not be contactable",
    saved: "Saved. Your profile's up to date.",
    save: "Save",
    postsLabel: "Posts",
    followersLabel: "Followers",
    followingLabel: "Following",
    postsSubtitle: "What you share as you go",
    portfolioSubtitle: "Your curated work, a professional showcase",
    settingsTitle: "Profile settings",
    settingsLink: "Settings",
    accountSectionTitle: "Account",
    contactSectionTitle: "Contact",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "username, without the @",
    languageLabel: "Language",
    weeklyEmailTitle: "Your weekly email",
    weeklyEmailToggle: "Receive the weekly email",
    legalLinksTitle: "Legal information",
    mentionsLegales: "Legal notice (Mentions légales)",
    confidentialite: "Privacy policy",
    cgu: "Terms of use",
  },
  submission: {
    title: "Submit an event",
    subtitle: "Your submission will be reviewed before appearing in the feed.",
    titre: "Title",
    description: "Description",
    lieu: "Venue",
    heureLocale: (ville, tz) => `Local time in ${ville} (${tz}).`,
    dateFinLabel: "End date (optional)",
    dateFinHint: "The exhibition stays visible until this date.",
    annonceDisclaimer:
      "The transaction (payment, exchange) happens directly between you, outside the app — we don't handle it.",
    submitted: "Sent! We'll take a quick look before it goes live.",
    submittedTrusted: "Published right away — your past submissions earned you trusted status.",
    submit: "Submit",
    repeatWeekly: "Repeat weekly",
    repeatCountLabel: "Number of occurrences (including this one)",
    repeatHint: "Each occurrence is reviewed separately.",
    coutLabel: "Cost",
    coutPlaceholder: "— Choose —",
    coutDetailPlaceholder: "Detail (optional) — e.g. €50 application fee",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? "shop" : "event";
      return count > 1
        ? `${count} ${nom}s without a precise location — find them in the list.`
        : `${count} ${nom} without a precise location — find it in the list.`;
    },
  },
  matching: {
    title: "Matching suggestions",
    subtitle: "Same city, a shared discipline, and a shared “looking for” tag.",
    needTag: "Add at least one “looking for” tag to your profile to see suggestions.",
    noResults: "No one to suggest just yet — check back soon.",
    contact: "Contact",
    noContact: "No contact info provided",
    propose: "Propose an exchange",
    proposed: "Exchange proposed",
  },
  communaute: {
    title: (ville) => `${ville} Community`,
    noMessages: "No messages yet — start the conversation.",
    placeholder: "Write a message…",
    send: "Send",
    anonyme: "Anonymous",
    groupNotFound: "No group found for this city.",
    reply: "Reply",
    replyingTo: (nom) => `Replying to ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} replies` : `${count} reply`),
  },
  freeDays: {
    title: "Free entry this week",
    fromHour: (hour) => `from ${hour}:00`,
    reservationRequired: "booking required",
    reservationRecommended: "booking recommended",
    emailSubject: (ville) => `Free entry in ${ville} this week — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} event${count > 1 ? "s" : ""} in ${ville} this week — Kamissa`,
    greeting: (nom) => `Hi ${nom},`,
    intro: (ville) => `Here are the events in ${ville} for the next 7 days:`,
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} new ${matches > 1 ? "people match" : "person matches"} what you're looking for`);
      }
      if (messages > 0) {
        parts.push(`${messages} new message${messages > 1 ? "s" : ""} in the ${ville} group`);
      }
      return parts.join(", and ");
    },
  },
  moderation: {
    title: "Moderation",
    empty: "No pending event.",
    publish: "Publish",
    reject: "Reject",
    rejectConfirm: "Reject and delete this event? This can't be undone.",
    submittedBy: (nom) => `Submitted by ${nom}`,
    loadError: (message) => `Trouble loading submissions (${message}).`,
    edit: "Edit",
    saved: "Changes saved.",
    editingAsModerator: "You're editing this event as a moderator: its status stays as it is.",
    source: "Source",
    reports: {
      title: "Reports",
      empty: "No reports.",
      reported: "Reported profile",
      by: (nom) => `by ${nom}`,
      resolve: "Mark as handled",
    },
    shops: {
      title: "Pending shops",
      empty: "No shops pending review.",
      rejectConfirm: "Reject and delete this shop? This can't be undone.",
    },
    moderators: {
      title: "Moderators",
      intro: "A moderator approves events and shops, reads reports and can appoint other moderators.",
      you: "(you)",
      searchPlaceholder: "Search a member by name",
      noResult: "No member found.",
      promote: "Make moderator",
      demote: "Remove",
      already: "Already a moderator",
      promoteConfirm: (nom: string) => `Make ${nom} a moderator? They will be able to publish, reject and appoint other moderators.`,
      demoteConfirm: (nom: string) => `Remove ${nom} as a moderator?`,
    },
  },
  portfolio: {
    title: "My portfolio",
    addTitle: "Add a piece",
    addPiece: "Add a piece",
    titre: "Title",
    technique: "Technique",
    annee: "Year",
    image: "Image",
    add: "Add",
    empty: "Your portfolio's empty — add your first piece.",
    delete: "Delete",
    private: "Private portfolio",
    pdfTitle: "Full portfolio (PDF)",
    pdfHint: "Already have a laid-out portfolio? Attach it as a PDF (20 MB max). It follows your portfolio's public / private setting.",
    pdfUpload: "Upload a PDF",
    pdfReplace: "Replace",
    pdfRemove: "Remove",
    pdfView: "View portfolio (PDF)",
    pdfInvalid: "This file isn't a PDF.",
    pdfTooLarge: "This PDF is over 20 MB. Export it at \"screen\" or \"web\" quality to make it lighter.",
  },
  posts: {
    title: "My posts",
    legende: "Caption",
    media: "Photo or video",
    mediaHint: "Video: MP4 or MOV, 30 MB max (about 30 to 45 seconds).",
    videoUploading: "Uploading your video: keep this page open.",
    publish: "Post",
    empty: "Nothing to show yet — post your first photo.",
    comments: "Comments",
    addComment: "Write a comment…",
    send: "Send",
    delete: "Delete",
    private: "Private posts",
  },
  library: {
    title: "Private library",
    subtitle: "Your personal space, never shared.",
    titre: "Title",
    contenu: "Content",
    image: "Image",
    add: "Add",
    empty: "Your library's empty — keep here whatever you want just for you.",
    delete: "Delete",
  },
  artiste: {
    directory: "Artists",
    follow: "Follow",
    unfollow: "Unfollow",
    portfolio: "Portfolio",
    posts: "Posts",
    followers: (count) => `${count} follower${count > 1 ? "s" : ""}`,
    following: (count) => `${count} following`,
    notFound: "Profile not found.",
    verified: "Verified account",
  },
  shops: {
    title: "Art supply shops",
    addShop: "Add a shop",
    nom: "Name",
    adresse: "Address",
    description: "Description",
    lien: "Link",
    invalidLink: "This link isn’t a valid web address (for example: https://shop.com).",
    add: "Add",
    empty: "No shops listed yet.",
    delete: "Delete",
    tabList: "List",
    tabMap: "Map",
    disciplineLabel: "Discipline",
    submitPending: "Thanks! Your shop will show up once a moderator approves it.",
    loginToPropose: "to suggest a shop.",
    searchPlaceholder: "Search a shop…",
    allCategories: "All categories",
  },
  calendar: {
    tab: "Calendar",
    today: "Today",
  },
  safety: {
    block: "Block",
    blockConfirm: "Block this person? You won't see their profile or content anymore, and they won't be able to contact you.",
    blocked: "Blocked",
    unblock: "Unblock",
    report: "Report",
    reportTitle: "Report",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Inappropriate behavior",
    reportReasonImpersonation: "Impersonation",
    reportReasonOther: "Other",
    reportDescriptionPlaceholder: "Details (optional)",
    reportSubmit: "Send report",
    reportSent: "Report sent, thank you.",
    cancel: "Cancel",
    blockedUsersTitle: "Blocked users",
    noBlockedUsers: "No one blocked — good sign.",
  },
  account: {
    exportData: "Download my data",
    exportHint: "Profile, published posts, submitted and saved events, as JSON.",
    exportButton: "Download",
    deleteAccount: "Delete my account",
    deleteWarning: "This is permanent: once your data (profile, posts, portfolio, private library, messages) is gone, it's gone. Still want to continue?",
    deleteConfirmLabel: (word) => `Type ${word} to confirm`,
    deleteConfirmWord: "DELETE",
    deleteButton: "Delete permanently",
    deleteError: "That didn't work — try again or reach out.",
  },
  onboarding: {
    stepLabel: (step, total) => `Step ${step} of ${total}`,
    back: "Back",
    next: "Continue",
    skip: "Skip",
    finish: "Let's go",
    saveError: "Something went wrong, try again.",
    step1Title: "What's your main city?",
    step1Hint: "We'll show you this city's events first.",
    step2Title: "Which disciplines do you practice?",
    step2Hint: "Pick at least one.",
    step3Title: "What kind of profile are you?",
    step4Title: "What are you looking for?",
    step4Hint: "Optional — used to suggest relevant connections.",
    step5Title: "You're all set!",
    step5Intro: "Every week, you'll get an email with the events coming up in your city — something like this:",
    step5ExampleEvents: [
      "Opening · Monday July 27, 8:00 PM — Lignes de fuite",
      "Workshop · Wednesday July 29, 2:00 PM — Taille directe sur pierre",
      "Exhibition · Saturday August 1, 11:00 AM — Résidences croisées",
    ],
  },
};

export const el: Dictionary = {
  villeLabels: { Paris: "Παρίσι", Athènes: "Αθήνα", Amsterdam: "Άμστερνταμ" },
  eventTypeLabels: {
    vernissage: "Εγκαίνια",
    expo: "Έκθεση",
    workshop: "Εργαστήριο",
    open_call: "Ανοιχτή πρόσκληση",
    residency: "Καλλιτεχνική διαμονή",
    annonce: "Αγγελία",
  },
  announcementSubtypeLabels: {
    oeuvre: "Έργο",
    materiel: "Υλικά",
    atelier: "Ατελιέ",
  },
  profileTypeLabels: {
    artiste_pro: "Επαγγελματίας καλλιτέχνης",
    amateur: "Ερασιτέχνης καλλιτέχνης",
    galerie: "Γκαλερί",
    institution: "Φορέας",
    curateur: "Επιμελητής/τρια",
  },
  matchingTagLabels: {
    atelier_partage: "Κοινό ατελιέ",
    collaborations: "Συνεργασίες",
    mentorat: "Καθοδήγηση",
  },
  disciplineLabels: {
    Peinture: "Ζωγραφική",
    Sculpture: "Γλυπτική",
    Performance: "Περφόρμανς",
    Multidisciplinaire: "Διεπιστημονικό",
    Poterie: "Κεραμική",
    Broderie: "Κέντημα",
    Costumes: "Κοστούμια",
  },
  coutLabels: {
    gratuit: "Δωρεάν",
    payant: "Επί πληρωμή",
  },
  nav: {
    evenements: "Εκδηλώσεις",
    matching: "Αντιστοίχιση",
    communaute: "Κοινότητα",
    profil: "Προφίλ",
    moderation: "Έλεγχος",
    connexion: "Σύνδεση",
    deconnexion: "Αποσύνδεση",
  },
  common: {
    loading: "Φόρτωση…",
    save: "Αποθήκευση",
    cancel: "Ακύρωση",
    delete: "Διαγραφή",
    profileNotFound: "Το προφίλ δεν βρέθηκε.",
    imageUnsupported: "Δεν ήταν δυνατή η ανάγνωση της φωτογραφίας (μορφή RAW/DNG ή μη υποστηριζόμενη). Διάλεξε φωτογραφία JPEG ή PNG ή απενεργοποίησε το ProRAW στην κάμερα του iPhone.",
    imageTooLarge: "Η φωτογραφία είναι πολύ μεγάλη, ακόμη και μετά τη μείωση. Διάλεξε μια πιο ελαφριά εικόνα.",
    videoUnsupported: "Αυτή η μορφή βίντεο δεν υποστηρίζεται. Χρησιμοποίησε βίντεο MP4 ή MOV.",
    videoTooLarge: "Το βίντεο ξεπερνά τα 30 MB (περίπου 30 δευτερόλεπτα από κινητό σε 1080p, 45 σε 720p). Κόψ'το ή τράβηξέ το σε 720p ή 1080p αντί για 4K.",
    public: "Δημόσιο",
    prive: "Ιδιωτικό",
    loadMore: "Φόρτωση περισσότερων",
    share: "Κοινοποίηση",
    allCities: "Όλες οι πόλεις",
  },
  shareMenu: {
    label: "Κοινοποίηση μέσω",
    copyLink: "Αντιγραφή συνδέσμου",
    email: "Email",
    more: "Άλλες εφαρμογές…",
  },
  toast: {
    linkCopied: "Ο σύνδεσμος αντιγράφηκε ✓",
    eventAdded: "Η εκδήλωση προστέθηκε ✓",
    shopAdded: "Το κατάστημα προστέθηκε ✓",
  },
  profileBanner: {
    message: "Συμπλήρωσε το προφίλ σου για να είσαι ορατός/ή στην Κοινότητα.",
    cta: "Συμπλήρωση",
  },
  notifications: {
    title: "Ειδοποιήσεις",
    empty: "Καμία ειδοποίηση ακόμη.",
    markAllRead: "Σήμανση όλων ως αναγνωσμένα",
    typeFollower: (nom) => `Ο/Η ${nom} άρχισε να σε ακολουθεί.`,
    typeMatch: (nom) => `Πρόταση ανταλλαγής από ${nom}.`,
    typeComment: (nom) => `Ο/Η ${nom} σχολίασε το post σου.`,
    prefsTitle: "Ειδοποιήσεις",
    prefsFollowers: "Νέοι ακόλουθοι",
    prefsMatching: "Προτάσεις αντιστοίχισης",
    prefsComments: "Σχόλια στα posts μου",
  },
  modal: {
    addEventTitle: "Προσθήκη εκδήλωσης",
    addShopTitle: "Προσθήκη καταστήματος",
    close: "Κλείσιμο",
  },
  evenements: {
    tabTous: "Όλες",
    tabMes: "Οι εκδηλώσεις μου",
    tabCarte: "Χάρτης",
    proposer: "Προσθήκη εκδήλωσης",
    searchPlaceholder: "Αναζήτηση εκδήλωσης…",
    filtersButton: "Φίλτρα",
    tousTypes: "Όλοι οι τύποι",
    toutesDisciplines: "Όλες οι ειδικότητες",
    tousCouts: "Όλα",
    loadError: (message) => `Πρόβλημα στη φόρτωση των εκδηλώσεων (${message}) — δοκίμασε ξανά σε λίγο.`,
    noResults: "Τίποτα δεν ταιριάζει με αυτά τα φίλτρα — δοκίμασε να αφαιρέσεις κάποιο.",
    loginToSee: "για να δεις τις εκδηλώσεις σου.",
    loginLink: "Σύνδεση",
    jeViens: "Θα έρθω",
    sauvegardes: "Αποθηκευμένα",
    noneYet: "Τίποτα ακόμη — πέρασε ξανά σύντομα, ή πρόσθεσε το πρώτο εσύ.",
    mesSoumissions: "Οι προτάσεις μου",
    noSubmissions: "Δεν έχεις προτείνει καμία εκδήλωση ακόμη.",
    statutEnAttente: "Σε αναμονή έγκρισης",
    statutPublie: "Δημοσιευμένο",
    editLink: "Επεξεργασία",
    withdrawLink: "Απόσυρση",
    withdrawConfirm: "Απόσυρση αυτής της εκδήλωσης; Δεν μπορεί να αναιρεθεί.",
    greeting: (hour, nom) => (hour < 18 ? `Καλημέρα ${nom} 👋` : `Καλησπέρα ${nom} 👋`),
    highlightThisWeek: (count, ville) =>
      `${count} εκδήλωση${count > 1 ? "εις" : ""} αυτή την εβδομάδα στην ${ville}`,
    highlightGoing: (titre, date) => `Επόμενη εκδήλωση: ${titre} · ${date}`,
    highlightMatch: "Νέα πρόταση αντιστοίχισης:",
    tagline: "Η τέχνη παντού, πάντα.",
    until: (date) => `Έως ${date}`,
    greetingShort: (hour, nom) => (hour < 18 ? `Καλημέρα, ${nom}` : `Καλησπέρα, ${nom}`),
    thisWeekLabel: (count, ville) => `εκδήλωση${count > 1 ? "εις" : ""} αυτή την εβδομάδα στην ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Αποθήκευση",
    sauvegarde: "Αποθηκεύτηκε ✓",
    jeViens: "Θα έρθω",
    jeViensActif: "Θα έρθω ✓",
    loginToSave: "Συνδέσου για αποθήκευση",
  },
  eventDetail: {
    back: "Πίσω στις εκδηλώσεις",
    loadError: (message) => `Πρόβλημα στη φόρτωση αυτής της εκδήλωσης (${message}) — δοκίμασε ξανά;`,
    annonceDisclaimer:
      "Αγγελία μεταξύ ιδιωτών: η συναλλαγή γίνεται απευθείας με το άτομο, εκτός εφαρμογής.",
    addToGoogleCalendar: "Google Calendar",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) =>
      `${names} — ${count > 1 ? "άτομα που ακολουθείς θα πάνε" : "άτομο που ακολουθείς θα πάει"}.`,
  },
  auth: {
    seConnecter: "Σύνδεση",
    sInscrire: "Εγγραφή",
    email: "Email",
    motDePasse: "Κωδικός",
    nom: "Όνομα",
    motDePasseOublie: "Ξέχασες τον κωδικό;",
    resetInstructions: "Γράψε το email σου, θα σου στείλουμε σύνδεσμο για νέο κωδικό.",
    envoyerLeLien: "Αποστολή συνδέσμου",
    resetEmailSent: "Αν υπάρχει λογαριασμός για αυτή τη διεύθυνση, μόλις στάλθηκε σύνδεσμος επαναφοράς.",
    accountCreated: "Ο λογαριασμός δημιουργήθηκε! Έλεγξε τα εισερχόμενά σου για να επιβεβαιώσεις πριν συνδεθείς.",
    accountExists: "Υπάρχει ήδη λογαριασμός με αυτό το email. Συνδέσου ή πάτησε «Ξέχασες τον κωδικό;» αν δεν τον θυμάσαι.",
    linkInvalid: "Αυτός ο σύνδεσμος έληξε ή έχει ήδη χρησιμοποιηθεί. Ζήτησε νέο email: πάτησε «Ξέχασες τον κωδικό;» ή δοκίμασε ξανά την εγγραφή.",
    resendConfirmation: "Δεν έλαβες το email;",
    resendConfirmationSent: "Το email επιβεβαίωσης στάλθηκε ξανά — έλεγξε τα εισερχόμενά σου.",
    acceptTermsPrefix: "Αποδέχομαι τους ",
    acceptTermsCgu: "Όρους Χρήσης",
    acceptTermsAnd: " και την ",
    acceptTermsPrivacy: "Πολιτική Απορρήτου",
  },
  resetPassword: {
    title: "Νέος κωδικός",
    nouveauMotDePasse: "Νέος κωδικός",
    confirmerMotDePasse: "Επιβεβαίωση κωδικού",
    submit: "Αποθήκευση κωδικού",
    mismatch: "Οι δύο κωδικοί δεν ταιριάζουν — δοκίμασε ξανά.",
  },
  profil: {
    title: "Το προφίλ μου",
    nom: "Όνομα",
    ville: "Πόλη",
    typeProfil: "Τύπος προφίλ",
    disciplines: "Ειδικότητες",
    bio: "Βιογραφικό",
    jeCherche: "Αναζητώ",
    emailContact: "Email επικοινωνίας",
    emailContactHint: "(προαιρετικό, ορατό σε άλλους καλλιτέχνες)",
    emailContactPlaceholder: "Άφησέ το κενό αν δεν θες να σε βρίσκουν",
    saved: "Αποθηκεύτηκε. Το προφίλ σου είναι ενημερωμένο.",
    save: "Αποθήκευση",
    postsLabel: "Posts",
    followersLabel: "Ακόλουθοι",
    followingLabel: "Ακολουθεί",
    postsSubtitle: "Ό,τι μοιράζεσαι στην πορεία",
    portfolioSubtitle: "Η επιλεγμένη δουλειά σου, επαγγελματική βιτρίνα",
    settingsTitle: "Ρυθμίσεις προφίλ",
    settingsLink: "Ρυθμίσεις",
    accountSectionTitle: "Λογαριασμός",
    contactSectionTitle: "Επικοινωνία",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "όνομα χρήστη, χωρίς το @",
    languageLabel: "Γλώσσα",
    weeklyEmailTitle: "Το εβδομαδιαίο email σου",
    weeklyEmailToggle: "Λήψη του εβδομαδιαίου email",
    legalLinksTitle: "Νομικές πληροφορίες",
    mentionsLegales: "Νομική σημείωση (Mentions légales)",
    confidentialite: "Πολιτική απορρήτου",
    cgu: "Όροι χρήσης",
  },
  submission: {
    title: "Πρόταση εκδήλωσης",
    subtitle: "Η πρότασή σου θα ελεγχθεί πριν εμφανιστεί στη ροή.",
    titre: "Τίτλος",
    description: "Περιγραφή",
    lieu: "Χώρος",
    heureLocale: (ville, tz) => `Τοπική ώρα στην ${ville} (${tz}).`,
    dateFinLabel: "Ημερομηνία λήξης (προαιρετικά)",
    dateFinHint: "Η έκθεση παραμένει ορατή έως αυτή την ημερομηνία.",
    annonceDisclaimer:
      "Η συναλλαγή (πληρωμή, ανταλλαγή) γίνεται απευθείας μεταξύ σας, εκτός εφαρμογής — δεν εμπλεκόμαστε.",
    submitted: "Στάλθηκε! Θα της ρίξουμε μια ματιά πριν δημοσιευτεί.",
    submittedTrusted: "Δημοσιεύτηκε αμέσως — οι προηγούμενες προτάσεις σου σου χάρισαν την εμπιστοσύνη μας.",
    submit: "Υποβολή",
    repeatWeekly: "Επανάληψη κάθε εβδομάδα",
    repeatCountLabel: "Αριθμός επαναλήψεων (μαζί με αυτή)",
    repeatHint: "Κάθε επανάληψη ελέγχεται ξεχωριστά.",
    coutLabel: "Κόστος",
    coutPlaceholder: "— Επίλεξε —",
    coutDetailPlaceholder: "Λεπτομέρεια (προαιρετικό) — π.χ. 50€ τέλος συμμετοχής",
  },
  map: {
    noCoordinates: (count, kind) => {
      if (kind === "shops") {
        return count > 1
          ? `${count} καταστήματα χωρίς ακριβή τοποθεσία — βρες τα στη λίστα.`
          : `${count} κατάστημα χωρίς ακριβή τοποθεσία — βρες το στη λίστα.`;
      }
      return count > 1
        ? `${count} εκδηλώσεις χωρίς ακριβή τοποθεσία — βρες τις στη λίστα.`
        : `${count} εκδήλωση χωρίς ακριβή τοποθεσία — βρες τη στη λίστα.`;
    },
  },
  matching: {
    title: "Προτάσεις αντιστοίχισης",
    subtitle: "Ίδια πόλη, κοινή ειδικότητα, και κοινή ετικέτα «αναζητώ».",
    needTag: "Πρόσθεσε τουλάχιστον μία ετικέτα «αναζητώ» στο προφίλ σου για να δεις προτάσεις.",
    noResults: "Κανείς για πρόταση αυτή τη στιγμή — ξαναπέρασε σύντομα.",
    contact: "Επικοινωνία",
    noContact: "Δεν έχει δοθεί στοιχείο επικοινωνίας",
    propose: "Πρόταση ανταλλαγής",
    proposed: "Η πρόταση στάλθηκε",
  },
  communaute: {
    title: (ville) => `Κοινότητα ${ville}`,
    noMessages: "Κανένα μήνυμα ακόμη — ξεκίνα τη συζήτηση.",
    placeholder: "Γράψε ένα μήνυμα…",
    send: "Αποστολή",
    anonyme: "Ανώνυμος",
    groupNotFound: "Δεν βρέθηκε κοινότητα για αυτή την πόλη.",
    reply: "Απάντηση",
    replyingTo: (nom) => `Απάντηση σε ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} απαντήσεις` : `${count} απάντηση`),
  },
  freeDays: {
    title: "Δωρεάν είσοδος αυτή την εβδομάδα",
    fromHour: (hour) => `από τις ${hour}:00`,
    reservationRequired: "απαιτείται κράτηση",
    reservationRecommended: "συνιστάται κράτηση",
    emailSubject: (ville) => `Δωρεάν είσοδος στην ${ville} αυτή την εβδομάδα — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} εκδήλωση${count > 1 ? "εις" : ""} στην ${ville} αυτή την εβδομάδα — Kamissa`,
    greeting: (nom) => `Γεια σου ${nom},`,
    intro: (ville) => `Ορίστε οι εκδηλώσεις στην ${ville} για τις επόμενες 7 μέρες:`,
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) parts.push(`${matches} νέες αντιστοιχίσεις με αυτό που ψάχνεις`);
      if (messages > 0) parts.push(`${messages} νέα μηνύματα στην ομάδα ${ville}`);
      return parts.join(" και ");
    },
  },
  moderation: {
    title: "Έλεγχος",
    empty: "Καμία εκδήλωση σε αναμονή.",
    publish: "Δημοσίευση",
    reject: "Απόρριψη",
    rejectConfirm: "Απόρριψη και διαγραφή αυτής της εκδήλωσης; Δεν μπορεί να αναιρεθεί.",
    submittedBy: (nom) => `Υποβλήθηκε από ${nom}`,
    loadError: (message) => `Πρόβλημα στη φόρτωση των προτάσεων (${message}).`,
    edit: "Επεξεργασία",
    saved: "Οι αλλαγές αποθηκεύτηκαν.",
    editingAsModerator: "Επεξεργάζεσαι αυτή την εκδήλωση ως συντονιστής: η κατάστασή της δεν αλλάζει.",
    source: "Πηγή",
    reports: {
      title: "Αναφορές",
      empty: "Καμία αναφορά.",
      reported: "Προφίλ που αναφέρθηκε",
      by: (nom) => `από ${nom}`,
      resolve: "Σήμανση ως διεκπεραιωμένη",
    },
    shops: {
      title: "Καταστήματα σε αναμονή",
      empty: "Κανένα κατάστημα σε αναμονή.",
      rejectConfirm: "Απόρριψη και διαγραφή αυτού του καταστήματος; Δεν μπορεί να αναιρεθεί.",
    },
    moderators: {
      title: "Συντονιστές",
      intro: "Ένας συντονιστής εγκρίνει εκδηλώσεις και καταστήματα, διαβάζει τις αναφορές και μπορεί να ορίσει άλλους συντονιστές.",
      you: "(εσύ)",
      searchPlaceholder: "Αναζήτηση μέλους με το όνομα",
      noResult: "Δεν βρέθηκε μέλος.",
      promote: "Ορισμός ως συντονιστή",
      demote: "Αφαίρεση",
      already: "Ήδη συντονιστής",
      promoteConfirm: (nom: string) => `Να οριστεί ο/η ${nom} συντονιστής; Θα μπορεί να δημοσιεύει, να απορρίπτει και να ορίζει άλλους συντονιστές.`,
      demoteConfirm: (nom: string) => `Αφαίρεση του ρόλου συντονιστή από τον/την ${nom};`,
    },
  },
  portfolio: {
    title: "Το portfolio μου",
    addTitle: "Προσθήκη έργου",
    addPiece: "Προσθήκη έργου",
    titre: "Τίτλος",
    technique: "Τεχνική",
    annee: "Έτος",
    image: "Εικόνα",
    add: "Προσθήκη",
    empty: "Το portfolio σου είναι άδειο — πρόσθεσε το πρώτο σου έργο.",
    delete: "Διαγραφή",
    private: "Ιδιωτικό portfolio",
    pdfTitle: "Πλήρες portfolio (PDF)",
    pdfHint: "Έχεις ήδη έτοιμο portfolio; Επισύναψέ το σε PDF (έως 20 MB). Ακολουθεί τη ρύθμιση δημόσιο / ιδιωτικό του portfolio σου.",
    pdfUpload: "Ανέβασμα PDF",
    pdfReplace: "Αντικατάσταση",
    pdfRemove: "Αφαίρεση",
    pdfView: "Δες το portfolio (PDF)",
    pdfInvalid: "Αυτό το αρχείο δεν είναι PDF.",
    pdfTooLarge: "Το PDF ξεπερνά τα 20 MB. Εξήγαγέ το σε ποιότητα «οθόνης» ή «web» για να γίνει πιο ελαφρύ.",
  },
  posts: {
    title: "Τα posts μου",
    legende: "Λεζάντα",
    media: "Φωτογραφία ή βίντεο",
    mediaHint: "Βίντεο: MP4 ή MOV, έως 30 MB (περίπου 30 με 45 δευτερόλεπτα).",
    videoUploading: "Το βίντεο ανεβαίνει: κράτα αυτή τη σελίδα ανοιχτή.",
    publish: "Δημοσίευση",
    empty: "Τίποτα να δείξουμε ακόμη — ανέβασε την πρώτη σου φωτογραφία.",
    comments: "Σχόλια",
    addComment: "Γράψε ένα σχόλιο…",
    send: "Αποστολή",
    delete: "Διαγραφή",
    private: "Ιδιωτικά posts",
  },
  library: {
    title: "Προσωπική βιβλιοθήκη",
    subtitle: "Ο προσωπικός σου χώρος, ποτέ κοινός.",
    titre: "Τίτλος",
    contenu: "Περιεχόμενο",
    image: "Εικόνα",
    add: "Προσθήκη",
    empty: "Η βιβλιοθήκη σου είναι άδεια — κράτα εδώ ό,τι θες μόνο για σένα.",
    delete: "Διαγραφή",
  },
  artiste: {
    directory: "Καλλιτέχνες",
    follow: "Ακολούθησε",
    unfollow: "Διακοπή",
    portfolio: "Portfolio",
    posts: "Posts",
    followers: (count) => `${count} ακόλουθοι`,
    following: (count) => `${count} ακολουθεί`,
    notFound: "Το προφίλ δεν βρέθηκε.",
    verified: "Επαληθευμένος λογαριασμός",
  },
  shops: {
    title: "Καταστήματα υλικών",
    addShop: "Προσθήκη καταστήματος",
    nom: "Όνομα",
    adresse: "Διεύθυνση",
    description: "Περιγραφή",
    lien: "Σύνδεσμος",
    invalidLink: "Αυτός ο σύνδεσμος δεν είναι έγκυρη διεύθυνση ιστού (π.χ. https://katastima.gr).",
    add: "Προσθήκη",
    empty: "Κανένα κατάστημα ακόμη.",
    delete: "Διαγραφή",
    tabList: "Λίστα",
    tabMap: "Χάρτης",
    disciplineLabel: "Ειδικότητα",
    submitPending: "Ευχαριστούμε! Το κατάστημα θα εμφανιστεί μετά την έγκριση από συντονιστή.",
    loginToPropose: "για να προτείνεις ένα κατάστημα.",
    searchPlaceholder: "Αναζήτηση καταστήματος…",
    allCategories: "Όλες οι κατηγορίες",
  },
  calendar: {
    tab: "Ημερολόγιο",
    today: "Σήμερα",
  },
  safety: {
    block: "Αποκλεισμός",
    blockConfirm: "Αποκλεισμός αυτού του ατόμου; Δεν θα βλέπεις πια το προφίλ ή το περιεχόμενό του, και δεν θα μπορεί να σε προσεγγίσει.",
    blocked: "Αποκλεισμένος/η",
    unblock: "Άρση αποκλεισμού",
    report: "Αναφορά",
    reportTitle: "Αναφορά",
    reportReasonSpam: "Ανεπιθύμητο περιεχόμενο",
    reportReasonBehavior: "Ανάρμοστη συμπεριφορά",
    reportReasonImpersonation: "Πλαστοπροσωπία",
    reportReasonOther: "Άλλο",
    reportDescriptionPlaceholder: "Λεπτομέρειες (προαιρετικό)",
    reportSubmit: "Αποστολή αναφοράς",
    reportSent: "Η αναφορά στάλθηκε, ευχαριστούμε.",
    cancel: "Ακύρωση",
    blockedUsersTitle: "Αποκλεισμένοι χρήστες",
    noBlockedUsers: "Κανείς αποκλεισμένος — μια χαρά.",
  },
  account: {
    exportData: "Λήψη των δεδομένων μου",
    exportHint: "Προφίλ, δημοσιευμένα posts, εκδηλώσεις που πρότεινες και αποθήκευσες, σε μορφή JSON.",
    exportButton: "Λήψη",
    deleteAccount: "Διαγραφή λογαριασμού",
    deleteWarning: "Είναι οριστικό: μόλις διαγραφούν τα δεδομένα σου (προφίλ, posts, portfolio, ιδιωτική βιβλιοθήκη, μηνύματα), δεν επιστρέφουν. Θες να συνεχίσεις;",
    deleteConfirmLabel: (word) => `Πληκτρολόγησε ${word} για επιβεβαίωση`,
    deleteConfirmWord: "ΔΙΑΓΡΑΦΗ",
    deleteButton: "Οριστική διαγραφή",
    deleteError: "Κάτι δεν πήγε καλά — δοκίμασε ξανά ή επικοινώνησε μαζί μας.",
  },
  onboarding: {
    stepLabel: (step, total) => `Βήμα ${step} από ${total}`,
    back: "Πίσω",
    next: "Συνέχεια",
    skip: "Παράλειψη",
    finish: "Ας ξεκινήσουμε",
    saveError: "Κάτι πήγε στραβά, δοκίμασε ξανά.",
    step1Title: "Ποια είναι η κύρια πόλη σου;",
    step1Hint: "Θα σου δείξουμε πρώτα τις εκδηλώσεις αυτής της πόλης.",
    step2Title: "Ποιες πειθαρχίες ασκείς;",
    step2Hint: "Διάλεξε τουλάχιστον μία.",
    step3Title: "Τι τύπος προφίλ είσαι;",
    step4Title: "Τι ψάχνεις;",
    step4Hint: "Προαιρετικό — χρησιμοποιείται για να σου προτείνουμε σχετικές γνωριμίες.",
    step5Title: "Είσαι έτοιμος/η!",
    step5Intro: "Κάθε εβδομάδα θα λαμβάνεις ένα email με τις επερχόμενες εκδηλώσεις στην πόλη σου — κάπως έτσι:",
    step5ExampleEvents: [
      "Εγκαίνια · Δευτέρα 27 Ιουλίου, 20:00 — Lignes de fuite",
      "Εργαστήριο · Τετάρτη 29 Ιουλίου, 14:00 — Taille directe sur pierre",
      "Έκθεση · Σάββατο 1 Αυγούστου, 11:00 — Résidences croisées",
    ],
  },
};

export const nl: Dictionary = {
  villeLabels: { Paris: "Parijs", Athènes: "Athene", Amsterdam: "Amsterdam" },
  eventTypeLabels: {
    vernissage: "Opening",
    expo: "Tentoonstelling",
    workshop: "Workshop",
    open_call: "Open call",
    residency: "Residentie",
    annonce: "Advertentie",
  },
  announcementSubtypeLabels: {
    oeuvre: "Kunstwerk",
    materiel: "Materiaal",
    atelier: "Atelier",
  },
  profileTypeLabels: {
    artiste_pro: "Professioneel kunstenaar",
    amateur: "Amateurkunstenaar",
    galerie: "Galerie",
    institution: "Instelling",
    curateur: "Curator",
  },
  matchingTagLabels: {
    atelier_partage: "Gedeeld atelier",
    collaborations: "Samenwerkingen",
    mentorat: "Mentorschap",
  },
  disciplineLabels: {
    Peinture: "Schilderkunst",
    Sculpture: "Beeldhouwkunst",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinair",
    Poterie: "Keramiek",
    Broderie: "Borduren",
    Costumes: "Kostuums",
  },
  coutLabels: {
    gratuit: "Gratis",
    payant: "Betaald",
  },
  nav: {
    evenements: "Agenda",
    matching: "Matching",
    communaute: "Community",
    profil: "Profiel",
    moderation: "Moderatie",
    connexion: "Inloggen",
    deconnexion: "Uitloggen",
  },
  common: {
    loading: "Laden…",
    save: "Opslaan",
    cancel: "Annuleren",
    delete: "Verwijderen",
    profileNotFound: "Profiel niet gevonden.",
    imageUnsupported: "Deze foto kan niet worden gelezen (RAW/DNG of niet-ondersteund formaat). Kies een JPEG- of PNG-foto, of zet ProRAW uit in de camera van je iPhone.",
    imageTooLarge: "Deze foto is te groot, ook na verkleinen. Kies een lichtere afbeelding.",
    videoUnsupported: "Dit videoformaat wordt niet ondersteund. Gebruik een MP4- of MOV-video.",
    videoTooLarge: "Deze video is groter dan 30 MB (ongeveer 30 seconden gefilmd met een telefoon in 1080p, 45 seconden in 720p). Kort hem in of film in 720p of 1080p in plaats van 4K.",
    public: "Openbaar",
    prive: "Privé",
    loadMore: "Meer laden",
    share: "Delen",
    allCities: "Alle steden",
  },
  shareMenu: {
    label: "Delen via",
    copyLink: "Link kopiëren",
    email: "E-mail",
    more: "Andere apps…",
  },
  toast: {
    linkCopied: "Link gekopieerd ✓",
    eventAdded: "Evenement toegevoegd ✓",
    shopAdded: "Winkel toegevoegd ✓",
  },
  profileBanner: {
    message: "Vul je profiel aan om zichtbaar te zijn in de Community.",
    cta: "Aanvullen",
  },
  notifications: {
    title: "Meldingen",
    empty: "Nog geen meldingen.",
    markAllRead: "Alles als gelezen markeren",
    typeFollower: (nom) => `${nom} volgt je nu.`,
    typeMatch: (nom) => `${nom} stelt een uitwisseling voor.`,
    typeComment: (nom) => `${nom} reageerde op je post.`,
    prefsTitle: "Meldingen",
    prefsFollowers: "Nieuwe volgers",
    prefsMatching: "Matchingsuggesties",
    prefsComments: "Reacties op mijn posts",
  },
  modal: {
    addEventTitle: "Een evenement toevoegen",
    addShopTitle: "Een winkel toevoegen",
    close: "Sluiten",
  },
  evenements: {
    tabTous: "Alles",
    tabMes: "Mijn evenementen",
    tabCarte: "Kaart",
    proposer: "Evenement toevoegen",
    searchPlaceholder: "Zoek een evenement…",
    filtersButton: "Filters",
    tousTypes: "Alle soorten",
    toutesDisciplines: "Alle disciplines",
    tousCouts: "Alles",
    loadError: (message) => `Probleem bij het laden van de evenementen (${message}) — probeer het zo opnieuw.`,
    noResults: "Niets gevonden met deze filters — laat er een of twee weg.",
    loginToSee: "om je evenementen te zien.",
    loginLink: "Log in",
    jeViens: "Ik ga",
    sauvegardes: "Bewaard",
    noneYet: "Nog niets hier — kom snel terug, of voeg als eerste iets toe.",
    mesSoumissions: "Mijn inzendingen",
    noSubmissions: "Je hebt nog niets ingestuurd.",
    statutEnAttente: "Wacht op controle",
    statutPublie: "Gepubliceerd",
    editLink: "Bewerken",
    withdrawLink: "Intrekken",
    withdrawConfirm: "Dit evenement intrekken? Dit kan niet ongedaan worden gemaakt.",
    greeting: (hour, nom) =>
      hour < 12 ? `Goedemorgen, ${nom} 👋` : hour < 18 ? `Goedemiddag, ${nom} 👋` : `Goedenavond, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} evenement${count > 1 ? "en" : ""} deze week in ${ville}`,
    highlightGoing: (titre, date) => `Volgende evenement: ${titre} · ${date}`,
    highlightMatch: "Nieuwe matchingsuggestie:",
    tagline: "Overal kunst, altijd.",
    until: (date) => `Tot ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Goedemorgen, ${nom}` : hour < 18 ? `Goedemiddag, ${nom}` : `Goedenavond, ${nom}`),
    thisWeekLabel: (count, ville) => `evenement${count > 1 ? "en" : ""} deze week in ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Bewaren",
    sauvegarde: "Bewaard ✓",
    jeViens: "Ik ga",
    jeViensActif: "Ik ga ✓",
    loginToSave: "Log in om te bewaren",
  },
  eventDetail: {
    back: "Terug naar de agenda",
    loadError: (message) => `Probleem bij het laden van dit evenement (${message}) — opnieuw proberen?`,
    annonceDisclaimer:
      "Advertentie tussen particulieren: de transactie gebeurt rechtstreeks met de persoon, buiten de app.",
    addToGoogleCalendar: "Google Agenda",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names} — ${count > 1 ? "mensen die je volgt gaan" : "iemand die je volgt gaat"}.`,
  },
  auth: {
    seConnecter: "Inloggen",
    sInscrire: "Aanmelden",
    email: "E-mail",
    motDePasse: "Wachtwoord",
    nom: "Naam",
    motDePasseOublie: "Wachtwoord vergeten?",
    resetInstructions: "Vul je e-mailadres in, dan sturen we je een link om een nieuw wachtwoord te kiezen.",
    envoyerLeLien: "Link versturen",
    resetEmailSent: "Als er een account bestaat voor dit adres, is er net een herstellink verstuurd.",
    accountCreated: "Account aangemaakt! Bekijk je inbox om je adres te bevestigen voordat je inlogt.",
    accountExists: "Er bestaat al een account met dit e-mailadres. Log in, of klik op “Wachtwoord vergeten?” als je het niet meer weet.",
    linkInvalid: "Deze link is verlopen of al gebruikt. Vraag een nieuwe e-mail aan: klik op “Wachtwoord vergeten?” of meld je opnieuw aan.",
    resendConfirmation: "Geen e-mail ontvangen?",
    resendConfirmationSent: "Bevestigingsmail opnieuw verstuurd — bekijk je inbox.",
    acceptTermsPrefix: "Ik ga akkoord met de ",
    acceptTermsCgu: "gebruiksvoorwaarden",
    acceptTermsAnd: " en het ",
    acceptTermsPrivacy: "privacybeleid",
  },
  resetPassword: {
    title: "Nieuw wachtwoord",
    nouveauMotDePasse: "Nieuw wachtwoord",
    confirmerMotDePasse: "Wachtwoord bevestigen",
    submit: "Wachtwoord opslaan",
    mismatch: "De wachtwoorden komen niet overeen — probeer het opnieuw.",
  },
  profil: {
    title: "Mijn profiel",
    nom: "Naam",
    ville: "Stad",
    typeProfil: "Soort profiel",
    disciplines: "Disciplines",
    bio: "Bio",
    jeCherche: "Ik zoek",
    emailContact: "Contact-e-mail",
    emailContactHint: "(optioneel, zichtbaar voor andere kunstenaars)",
    emailContactPlaceholder: "Laat leeg als je niet benaderd wilt worden",
    saved: "Opgeslagen. Je profiel is bijgewerkt.",
    save: "Opslaan",
    postsLabel: "Posts",
    followersLabel: "Volgers",
    followingLabel: "Volgend",
    postsSubtitle: "Wat je onderweg deelt",
    portfolioSubtitle: "Je geselecteerde werk, een professionele etalage",
    settingsTitle: "Profielinstellingen",
    settingsLink: "Instellingen",
    accountSectionTitle: "Account",
    contactSectionTitle: "Contact",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "gebruikersnaam, zonder @",
    languageLabel: "Taal",
    weeklyEmailTitle: "Je wekelijkse e-mail",
    weeklyEmailToggle: "De wekelijkse e-mail ontvangen",
    legalLinksTitle: "Juridische informatie",
    mentionsLegales: "Colofon (Mentions légales)",
    confidentialite: "Privacybeleid",
    cgu: "Gebruiksvoorwaarden",
  },
  submission: {
    title: "Een evenement insturen",
    subtitle: "Je inzending wordt gecontroleerd voordat ze in de agenda verschijnt.",
    titre: "Titel",
    description: "Beschrijving",
    lieu: "Locatie",
    heureLocale: (ville, tz) => `Lokale tijd in ${ville} (${tz}).`,
    dateFinLabel: "Einddatum (optioneel)",
    dateFinHint: "De tentoonstelling blijft tot deze datum zichtbaar.",
    annonceDisclaimer:
      "De transactie (betaling, ruil) gebeurt rechtstreeks tussen jullie, buiten de app — wij zijn er niet bij betrokken.",
    submitted: "Verstuurd! We kijken er even naar voordat het online komt.",
    submittedTrusted: "Meteen gepubliceerd — dankzij je eerdere inzendingen ben je een vertrouwde gebruiker.",
    submit: "Insturen",
    repeatWeekly: "Wekelijks herhalen",
    repeatCountLabel: "Aantal keer (inclusief deze)",
    repeatHint: "Elke keer wordt apart gecontroleerd.",
    coutLabel: "Kosten",
    coutPlaceholder: "— Kies —",
    coutDetailPlaceholder: "Details (optioneel) — bijv. € 50 inschrijfkosten",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? (count > 1 ? "winkels" : "winkel") : count > 1 ? "evenementen" : "evenement";
      return count > 1
        ? `${count} ${nom} zonder precieze locatie — je vindt ze in de lijst.`
        : `${count} ${nom} zonder precieze locatie — je vindt het in de lijst.`;
    },
  },
  matching: {
    title: "Matchingsuggesties",
    subtitle: "Dezelfde stad, een gedeelde discipline en een gedeelde “ik zoek”-tag.",
    needTag: "Voeg minstens één “ik zoek”-tag toe aan je profiel om suggesties te zien.",
    noResults: "Nog niemand om voor te stellen — kom snel terug.",
    contact: "Contact",
    noContact: "Geen contactgegevens opgegeven",
    propose: "Een uitwisseling voorstellen",
    proposed: "Uitwisseling voorgesteld",
  },
  communaute: {
    title: (ville) => `Community ${ville}`,
    noMessages: "Nog geen berichten — begin het gesprek.",
    placeholder: "Schrijf een bericht…",
    send: "Versturen",
    anonyme: "Anoniem",
    groupNotFound: "Geen groep gevonden voor deze stad.",
    reply: "Reageren",
    replyingTo: (nom) => `Reactie aan ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} reacties` : `${count} reactie`),
  },
  freeDays: {
    title: "Gratis toegang deze week",
    fromHour: (hour) => `vanaf ${hour}:00`,
    reservationRequired: "reserveren verplicht",
    reservationRecommended: "reserveren aanbevolen",
    emailSubject: (ville) => `Gratis toegang in ${ville} deze week — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} evenement${count > 1 ? "en" : ""} in ${ville} deze week — Kamissa`,
    greeting: (nom) => `Hoi ${nom},`,
    intro: (ville) => `Dit zijn de evenementen in ${ville} voor de komende 7 dagen:`,
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} ${matches > 1 ? "nieuwe mensen passen" : "nieuw persoon past"} bij wat je zoekt`);
      }
      if (messages > 0) {
        parts.push(`${messages} nieuw${messages > 1 ? "e berichten" : " bericht"} in de groep ${ville}`);
      }
      return parts.join(", en ");
    },
  },
  moderation: {
    title: "Moderatie",
    empty: "Geen evenementen in afwachting.",
    publish: "Publiceren",
    reject: "Afwijzen",
    rejectConfirm: "Dit evenement afwijzen en verwijderen? Dit kan niet ongedaan worden gemaakt.",
    submittedBy: (nom) => `Ingestuurd door ${nom}`,
    loadError: (message) => `Probleem bij het laden van de inzendingen (${message}).`,
    edit: "Bewerken",
    saved: "Wijzigingen opgeslagen.",
    editingAsModerator: "Je bewerkt dit evenement als moderator: de status blijft ongewijzigd.",
    source: "Bron",
    reports: {
      title: "Meldingen",
      empty: "Geen meldingen.",
      reported: "Gemeld profiel",
      by: (nom) => `door ${nom}`,
      resolve: "Als afgehandeld markeren",
    },
    shops: {
      title: "Winkels in afwachting",
      empty: "Geen winkels die op controle wachten.",
      rejectConfirm: "Deze winkel afwijzen en verwijderen? Dit kan niet ongedaan worden gemaakt.",
    },
    moderators: {
      title: "Moderators",
      intro: "Een moderator keurt evenementen en winkels goed, leest meldingen en kan andere moderators aanstellen.",
      you: "(jij)",
      searchPlaceholder: "Zoek een lid op naam",
      noResult: "Geen lid gevonden.",
      promote: "Moderator maken",
      demote: "Verwijderen",
      already: "Al moderator",
      promoteConfirm: (nom: string) => `${nom} moderator maken? Diegene kan dan publiceren, afwijzen en andere moderators aanstellen.`,
      demoteConfirm: (nom: string) => `De moderatorrol van ${nom} intrekken?`,
    },
  },
  portfolio: {
    title: "Mijn portfolio",
    addTitle: "Een werk toevoegen",
    addPiece: "Een werk toevoegen",
    titre: "Titel",
    technique: "Techniek",
    annee: "Jaar",
    image: "Afbeelding",
    add: "Toevoegen",
    empty: "Je portfolio is leeg — voeg je eerste werk toe.",
    delete: "Verwijderen",
    private: "Privéportfolio",
    pdfTitle: "Volledig portfolio (pdf)",
    pdfHint: "Heb je al een opgemaakt portfolio? Voeg het toe als pdf (max. 20 MB). Het volgt de instelling openbaar / privé van je portfolio.",
    pdfUpload: "Een pdf uploaden",
    pdfReplace: "Vervangen",
    pdfRemove: "Verwijderen",
    pdfView: "Portfolio bekijken (pdf)",
    pdfInvalid: "Dit bestand is geen pdf.",
    pdfTooLarge: "Deze pdf is groter dan 20 MB. Exporteer hem in de kwaliteit \"scherm\" of \"web\" om hem lichter te maken.",
  },
  posts: {
    title: "Mijn posts",
    legende: "Bijschrift",
    media: "Foto of video",
    mediaHint: "Video: MP4 of MOV, max. 30 MB (ongeveer 30 tot 45 seconden).",
    videoUploading: "Je video wordt geüpload: houd deze pagina open.",
    publish: "Plaatsen",
    empty: "Nog niets te zien — plaats je eerste foto.",
    comments: "Reacties",
    addComment: "Schrijf een reactie…",
    send: "Versturen",
    delete: "Verwijderen",
    private: "Privéposts",
  },
  library: {
    title: "Privébibliotheek",
    subtitle: "Je persoonlijke ruimte, nooit gedeeld.",
    titre: "Titel",
    contenu: "Inhoud",
    image: "Afbeelding",
    add: "Toevoegen",
    empty: "Je bibliotheek is leeg — bewaar hier wat alleen voor jou is.",
    delete: "Verwijderen",
  },
  artiste: {
    directory: "Kunstenaars",
    follow: "Volgen",
    unfollow: "Ontvolgen",
    portfolio: "Portfolio",
    posts: "Posts",
    followers: (count) => `${count} volger${count > 1 ? "s" : ""}`,
    following: (count) => `${count} volgend`,
    notFound: "Profiel niet gevonden.",
    verified: "Geverifieerd account",
  },
  shops: {
    title: "Kunstwinkels",
    addShop: "Een winkel toevoegen",
    nom: "Naam",
    adresse: "Adres",
    description: "Beschrijving",
    lien: "Link",
    invalidLink: "Deze link is geen geldig webadres (bijvoorbeeld: https://winkel.nl).",
    add: "Toevoegen",
    empty: "Nog geen winkels vermeld.",
    delete: "Verwijderen",
    tabList: "Lijst",
    tabMap: "Kaart",
    disciplineLabel: "Discipline",
    submitPending: "Bedankt! Je winkel verschijnt zodra een moderator hem goedkeurt.",
    loginToPropose: "om een winkel voor te stellen.",
    searchPlaceholder: "Zoek een winkel…",
    allCategories: "Alle categorieën",
  },
  calendar: {
    tab: "Kalender",
    today: "Vandaag",
  },
  safety: {
    block: "Blokkeren",
    blockConfirm: "Deze persoon blokkeren? Je ziet diens profiel en inhoud niet meer, en diegene kan geen contact meer met je opnemen.",
    blocked: "Geblokkeerd",
    unblock: "Deblokkeren",
    report: "Melden",
    reportTitle: "Melden",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Ongepast gedrag",
    reportReasonImpersonation: "Identiteitsfraude",
    reportReasonOther: "Anders",
    reportDescriptionPlaceholder: "Details (optioneel)",
    reportSubmit: "Melding versturen",
    reportSent: "Melding verstuurd, bedankt.",
    cancel: "Annuleren",
    blockedUsersTitle: "Geblokkeerde gebruikers",
    noBlockedUsers: "Niemand geblokkeerd — goed teken.",
  },
  account: {
    exportData: "Mijn gegevens downloaden",
    exportHint: "Profiel, geplaatste posts, ingestuurde en bewaarde evenementen, in JSON.",
    exportButton: "Downloaden",
    deleteAccount: "Mijn account verwijderen",
    deleteWarning: "Dit is definitief: je gegevens (profiel, posts, portfolio, privébibliotheek, berichten) zijn daarna weg. Wil je toch doorgaan?",
    deleteConfirmLabel: (word) => `Typ ${word} om te bevestigen`,
    deleteConfirmWord: "VERWIJDEREN",
    deleteButton: "Definitief verwijderen",
    deleteError: "Dat is niet gelukt — probeer het opnieuw of neem contact op.",
  },
  onboarding: {
    stepLabel: (step, total) => `Stap ${step} van ${total}`,
    back: "Terug",
    next: "Verder",
    skip: "Overslaan",
    finish: "Aan de slag",
    saveError: "Er ging iets mis, probeer het opnieuw.",
    step1Title: "In welke stad ben je vooral actief?",
    step1Hint: "We tonen je eerst de evenementen in deze stad.",
    step2Title: "Welke disciplines beoefen je?",
    step2Hint: "Kies er minstens één.",
    step3Title: "Wat voor profiel heb je?",
    step4Title: "Wat zoek je?",
    step4Hint: "Optioneel — om je relevante contacten voor te stellen.",
    step5Title: "Je bent er klaar voor!",
    step5Intro: "Elke week krijg je een e-mail met de komende evenementen in je stad — zoiets als dit:",
    step5ExampleEvents: [
      "Opening · maandag 27 juli, 20:00 — Lignes de fuite",
      "Workshop · woensdag 29 juli, 14:00 — Taille directe sur pierre",
      "Tentoonstelling · zaterdag 1 augustus, 11:00 — Résidences croisées",
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en, el, nl };
