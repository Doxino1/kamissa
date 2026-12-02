import type {
  AnnouncementSubtype,
  CoutType,
  EventType,
  MatchingTag,
  ProfileType,
  Ville,
} from "../types.ts";

export type Locale = "fr" | "en" | "el" | "nl" | "es" | "de" | "it" | "pt";

export const LOCALES: Locale[] = ["fr", "en", "el", "nl", "es", "de", "it", "pt"];

export const LOCALE_LABELS: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  el: "EL",
  nl: "NL",
  es: "ES",
  de: "DE",
  it: "IT",
  pt: "PT",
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

  authEmail: {
    resetSubject: string;
    resetTitle: string;
    resetBody: string;
    resetButton: string;
    resetIgnore: string;
    signupSubject: string;
    signupTitle: string;
    signupBody: string;
    signupButton: string;
    signupIgnore: string;
    codeSubject: string;
    codeBody: string;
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
    sectionOpening: string;
    sectionOnView: string;
    sectionLastChance: string;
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
  authEmail: {
    resetSubject: "Réinitialise ton mot de passe Kamissa",
    resetTitle: "Réinitialise ton mot de passe",
    resetBody: "Tu as demandé à réinitialiser ton mot de passe Kamissa. Clique sur le bouton ci-dessous pour en choisir un nouveau. Le lien ne fonctionne qu'une fois et expire au bout d'une heure.",
    resetButton: "Choisir un nouveau mot de passe",
    resetIgnore: "Si tu n'as rien demandé, ignore cet email : ton mot de passe ne changera pas.",
    signupSubject: "Confirme ton compte Kamissa",
    signupTitle: "Bienvenue chez Kamissa",
    signupBody: "Dernière étape : confirme ton adresse email pour activer ton compte.",
    signupButton: "Confirmer mon email",
    signupIgnore: "Si tu n'as pas créé de compte, ignore cet email.",
    codeSubject: "Ton code Kamissa",
    codeBody: "Voici ton code de vérification Kamissa. Il expire au bout d'une heure.",
  },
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
    sectionOpening: "Vernissages et ouvertures de la semaine",
    sectionOnView: "Toujours à voir",
    sectionLastChance: "Dernière chance",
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
  authEmail: {
    resetSubject: "Reset your Kamissa password",
    resetTitle: "Reset your password",
    resetBody: "You asked to reset your Kamissa password. Click the button below to choose a new one. The link works once and expires after one hour.",
    resetButton: "Choose a new password",
    resetIgnore: "If you didn't ask for this, you can ignore this email: your password won't change.",
    signupSubject: "Confirm your Kamissa account",
    signupTitle: "Welcome to Kamissa",
    signupBody: "One last step: confirm your email address to activate your account.",
    signupButton: "Confirm my email",
    signupIgnore: "If you didn't create an account, you can ignore this email.",
    codeSubject: "Your Kamissa code",
    codeBody: "Here is your Kamissa verification code. It expires after one hour.",
  },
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
    sectionOpening: "Openings this week",
    sectionOnView: "Still on view",
    sectionLastChance: "Last chance to visit",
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
  authEmail: {
    resetSubject: "Επαναφορά κωδικού Kamissa",
    resetTitle: "Επαναφορά κωδικού",
    resetBody: "Ζήτησες επαναφορά του κωδικού σου στο Kamissa. Πάτησε το κουμπί για να επιλέξεις νέο κωδικό. Ο σύνδεσμος λειτουργεί μία φορά και λήγει σε μία ώρα.",
    resetButton: "Νέος κωδικός",
    resetIgnore: "Αν δεν το ζήτησες εσύ, αγνόησε αυτό το email: ο κωδικός σου δεν θα αλλάξει.",
    signupSubject: "Επιβεβαίωσε τον λογαριασμό σου στο Kamissa",
    signupTitle: "Καλώς ήρθες στο Kamissa",
    signupBody: "Ένα τελευταίο βήμα: επιβεβαίωσε τη διεύθυνση email σου για να ενεργοποιήσεις τον λογαριασμό σου.",
    signupButton: "Επιβεβαίωση email",
    signupIgnore: "Αν δεν δημιούργησες λογαριασμό, αγνόησε αυτό το email.",
    codeSubject: "Ο κωδικός σου στο Kamissa",
    codeBody: "Αυτός είναι ο κωδικός επαλήθευσης για το Kamissa. Λήγει σε μία ώρα.",
  },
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
    sectionOpening: "Εγκαίνια και ανοίγματα της εβδομάδας",
    sectionOnView: "Ακόμη σε προβολή",
    sectionLastChance: "Τελευταία ευκαιρία",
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
  authEmail: {
    resetSubject: "Stel je Kamissa-wachtwoord opnieuw in",
    resetTitle: "Nieuw wachtwoord",
    resetBody: "Je hebt gevraagd om je Kamissa-wachtwoord opnieuw in te stellen. Klik op de knop hieronder om een nieuw wachtwoord te kiezen. De link werkt één keer en verloopt na een uur.",
    resetButton: "Nieuw wachtwoord kiezen",
    resetIgnore: "Heb je hier niet om gevraagd? Dan kun je deze e-mail negeren: je wachtwoord blijft hetzelfde.",
    signupSubject: "Bevestig je Kamissa-account",
    signupTitle: "Welkom bij Kamissa",
    signupBody: "Nog één stap: bevestig je e-mailadres om je account te activeren.",
    signupButton: "Mijn e-mailadres bevestigen",
    signupIgnore: "Heb je geen account aangemaakt? Dan kun je deze e-mail negeren.",
    codeSubject: "Je Kamissa-code",
    codeBody: "Dit is je verificatiecode voor Kamissa. Hij verloopt na een uur.",
  },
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
    sectionOpening: "Openingen van de week",
    sectionOnView: "Nog te zien",
    sectionLastChance: "Laatste kans",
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

export const es: Dictionary = {
  authEmail: {
    resetSubject: "Restablece tu contraseña de Kamissa",
    resetTitle: "Restablece tu contraseña",
    resetBody: "Has pedido restablecer tu contraseña de Kamissa. Haz clic en el botón de abajo para elegir una nueva. El enlace funciona una sola vez y caduca al cabo de una hora.",
    resetButton: "Elegir una nueva contraseña",
    resetIgnore: "Si no lo has pedido tú, ignora este correo: tu contraseña no cambiará.",
    signupSubject: "Confirma tu cuenta de Kamissa",
    signupTitle: "Bienvenido/a a Kamissa",
    signupBody: "Último paso: confirma tu dirección de correo para activar tu cuenta.",
    signupButton: "Confirmar mi correo",
    signupIgnore: "Si no has creado una cuenta, ignora este correo.",
    codeSubject: "Tu código de Kamissa",
    codeBody: "Este es tu código de verificación de Kamissa. Caduca al cabo de una hora.",
  },
  villeLabels: { Paris: "París", Athènes: "Atenas", Amsterdam: "Ámsterdam" },
  eventTypeLabels: {
    vernissage: "Inauguración",
    expo: "Exposición",
    workshop: "Taller",
    open_call: "Convocatoria",
    residency: "Residencia",
    annonce: "Anuncio",
  },
  announcementSubtypeLabels: {
    oeuvre: "Obra",
    materiel: "Material",
    atelier: "Taller",
  },
  profileTypeLabels: {
    artiste_pro: "Artista profesional",
    amateur: "Artista aficionado/a",
    galerie: "Galería",
    institution: "Institución",
    curateur: "Comisario/a",
  },
  matchingTagLabels: {
    atelier_partage: "Taller compartido",
    collaborations: "Colaboraciones",
    mentorat: "Mentoría",
  },
  disciplineLabels: {
    Peinture: "Pintura",
    Sculpture: "Escultura",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinar",
    Poterie: "Cerámica",
    Broderie: "Bordado",
    Costumes: "Vestuario",
  },
  coutLabels: {
    gratuit: "Gratis",
    payant: "De pago",
  },
  nav: {
    evenements: "Eventos",
    matching: "Matching",
    communaute: "Comunidad",
    profil: "Perfil",
    moderation: "Moderación",
    connexion: "Iniciar sesión",
    deconnexion: "Cerrar sesión",
  },
  common: {
    loading: "Cargando…",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    profileNotFound: "Perfil no encontrado.",
    imageUnsupported: "No se puede leer esta foto (RAW/DNG o formato no compatible). Elige una foto JPEG o PNG, o desactiva ProRAW en la cámara de tu iPhone.",
    imageTooLarge: "Esta foto es demasiado pesada, incluso reducida. Elige una imagen más ligera.",
    videoUnsupported: "Este formato de vídeo no es compatible. Usa un vídeo MP4 o MOV.",
    videoTooLarge: "Este vídeo supera los 30 MB (unos 30 segundos grabados con el móvil en 1080p, 45 segundos en 720p). Recórtalo o graba en 720p o 1080p en lugar de 4K.",
    public: "Público",
    prive: "Privado",
    loadMore: "Cargar más",
    share: "Compartir",
    allCities: "Todas las ciudades",
  },
  shareMenu: {
    label: "Compartir por",
    copyLink: "Copiar enlace",
    email: "Correo",
    more: "Otras apps…",
  },
  toast: {
    linkCopied: "Enlace copiado ✓",
    eventAdded: "Evento añadido ✓",
    shopAdded: "Tienda añadida ✓",
  },
  profileBanner: {
    message: "Completa tu perfil para ser visible en la Comunidad.",
    cta: "Completar",
  },
  notifications: {
    title: "Notificaciones",
    empty: "Aún no hay notificaciones.",
    markAllRead: "Marcar todo como leído",
    typeFollower: (nom) => `${nom} ha empezado a seguirte.`,
    typeMatch: (nom) => `${nom} te propone un intercambio.`,
    typeComment: (nom) => `${nom} ha comentado tu publicación.`,
    prefsTitle: "Notificaciones",
    prefsFollowers: "Nuevos seguidores",
    prefsMatching: "Sugerencias de matching",
    prefsComments: "Comentarios en mis publicaciones",
  },
  modal: {
    addEventTitle: "Añadir un evento",
    addShopTitle: "Añadir una tienda",
    close: "Cerrar",
  },
  evenements: {
    tabTous: "Todos",
    tabMes: "Mis eventos",
    tabCarte: "Mapa",
    proposer: "Proponer un evento",
    searchPlaceholder: "Buscar un evento…",
    filtersButton: "Filtros",
    tousTypes: "Todos los tipos",
    toutesDisciplines: "Todas las disciplinas",
    tousCouts: "Todos",
    loadError: (message) => `Problema al cargar los eventos (${message}): vuelve a intentarlo en un momento.`,
    noResults: "Nada coincide con estos filtros: prueba a quitar uno o dos.",
    loginToSee: "para ver tus eventos.",
    loginLink: "Inicia sesión",
    jeViens: "Voy",
    sauvegardes: "Guardados",
    noneYet: "Aún no hay nada aquí: vuelve pronto o sé el primero en añadir algo.",
    mesSoumissions: "Mis propuestas",
    noSubmissions: "Aún no has propuesto nada.",
    statutEnAttente: "Pendiente de revisión",
    statutPublie: "Publicado",
    editLink: "Editar",
    withdrawLink: "Retirar",
    withdrawConfirm: "¿Retirar este evento? No se puede deshacer.",
    greeting: (hour, nom) =>
      hour < 12 ? `Buenos días, ${nom} 👋` : hour < 20 ? `Buenas tardes, ${nom} 👋` : `Buenas noches, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} evento${count > 1 ? "s" : ""} esta semana en ${ville}`,
    highlightGoing: (titre, date) => `Próximo evento: ${titre} · ${date}`,
    highlightMatch: "Nueva sugerencia de matching:",
    tagline: "Arte en todas partes, todo el tiempo.",
    until: (date) => `Hasta el ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Buenos días, ${nom}` : hour < 20 ? `Buenas tardes, ${nom}` : `Buenas noches, ${nom}`),
    thisWeekLabel: (count, ville) => `evento${count > 1 ? "s" : ""} esta semana en ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Guardar",
    sauvegarde: "Guardado ✓",
    jeViens: "Voy",
    jeViensActif: "Voy ✓",
    loginToSave: "Inicia sesión para guardar",
  },
  eventDetail: {
    back: "Volver a los eventos",
    loadError: (message) => `Problema al cargar este evento (${message}): ¿lo intentas de nuevo?`,
    annonceDisclaimer:
      "Anuncio entre particulares: la transacción se hace directamente con la persona, fuera de la app.",
    addToGoogleCalendar: "Google Calendar",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names}: ${count > 1 ? "personas que sigues van" : "una persona que sigues va"}.`,
  },
  auth: {
    seConnecter: "Iniciar sesión",
    sInscrire: "Registrarse",
    email: "Correo",
    motDePasse: "Contraseña",
    nom: "Nombre",
    motDePasseOublie: "¿Has olvidado la contraseña?",
    resetInstructions: "Escribe tu correo y te enviaremos un enlace para elegir una contraseña nueva.",
    envoyerLeLien: "Enviar el enlace",
    resetEmailSent: "Si existe una cuenta con esta dirección, acabamos de enviar un enlace para restablecerla.",
    accountCreated: "¡Cuenta creada! Revisa tu bandeja de entrada para confirmar tu dirección antes de iniciar sesión.",
    accountExists: "Ya existe una cuenta con este correo. Inicia sesión, o haz clic en «¿Has olvidado la contraseña?» si no la recuerdas.",
    linkInvalid: "Este enlace ha caducado o ya se ha usado. Pide un correo nuevo: haz clic en «¿Has olvidado la contraseña?» o vuelve a registrarte.",
    resendConfirmation: "¿No te ha llegado el correo?",
    resendConfirmationSent: "Correo de confirmación reenviado: revisa tu bandeja de entrada.",
    acceptTermsPrefix: "Acepto las ",
    acceptTermsCgu: "condiciones de uso",
    acceptTermsAnd: " y la ",
    acceptTermsPrivacy: "política de privacidad",
  },
  resetPassword: {
    title: "Nueva contraseña",
    nouveauMotDePasse: "Nueva contraseña",
    confirmerMotDePasse: "Confirmar la contraseña",
    submit: "Guardar la contraseña",
    mismatch: "Las contraseñas no coinciden: inténtalo de nuevo.",
  },
  profil: {
    title: "Mi perfil",
    nom: "Nombre",
    ville: "Ciudad",
    typeProfil: "Tipo de perfil",
    disciplines: "Disciplinas",
    bio: "Bio",
    jeCherche: "Busco",
    emailContact: "Correo de contacto",
    emailContactHint: "(opcional, visible para otros artistas)",
    emailContactPlaceholder: "Déjalo vacío si no quieres que te contacten",
    saved: "Guardado. Tu perfil está al día.",
    save: "Guardar",
    postsLabel: "Publicaciones",
    followersLabel: "Seguidores",
    followingLabel: "Siguiendo",
    postsSubtitle: "Lo que compartes sobre la marcha",
    portfolioSubtitle: "Tu obra seleccionada, un escaparate profesional",
    settingsTitle: "Ajustes del perfil",
    settingsLink: "Ajustes",
    accountSectionTitle: "Cuenta",
    contactSectionTitle: "Contacto",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "usuario, sin la @",
    languageLabel: "Idioma",
    weeklyEmailTitle: "Tu correo semanal",
    weeklyEmailToggle: "Recibir el correo semanal",
    legalLinksTitle: "Información legal",
    mentionsLegales: "Aviso legal (Mentions légales)",
    confidentialite: "Política de privacidad",
    cgu: "Condiciones de uso",
  },
  submission: {
    title: "Proponer un evento",
    subtitle: "Tu propuesta se revisará antes de aparecer en la agenda.",
    titre: "Título",
    description: "Descripción",
    lieu: "Lugar",
    heureLocale: (ville, tz) => `Hora local de ${ville} (${tz}).`,
    dateFinLabel: "Fecha de fin (opcional)",
    dateFinHint: "La exposición seguirá visible hasta esta fecha.",
    annonceDisclaimer:
      "La transacción (pago, intercambio) se hace directamente entre vosotros, fuera de la app: no intervenimos.",
    submitted: "¡Enviado! Le echaremos un vistazo antes de publicarlo.",
    submittedTrusted: "Publicado al instante: tus propuestas anteriores te dan el estatus de colaborador de confianza.",
    submit: "Enviar",
    repeatWeekly: "Repetir cada semana",
    repeatCountLabel: "Número de veces (incluida esta)",
    repeatHint: "Cada fecha se revisa por separado.",
    coutLabel: "Precio",
    coutPlaceholder: "— Elige —",
    coutDetailPlaceholder: "Detalle (opcional): p. ej., 50 € de gastos de inscripción",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? (count > 1 ? "tiendas" : "tienda") : count > 1 ? "eventos" : "evento";
      return count > 1
        ? `${count} ${nom} sin ubicación precisa: los encontrarás en la lista.`
        : `${count} ${nom} sin ubicación precisa: lo encontrarás en la lista.`;
    },
  },
  matching: {
    title: "Sugerencias de matching",
    subtitle: "Misma ciudad, una disciplina en común y una etiqueta «busco» en común.",
    needTag: "Añade al menos una etiqueta «busco» a tu perfil para ver sugerencias.",
    noResults: "Todavía no hay nadie que sugerir: vuelve pronto.",
    contact: "Contacto",
    noContact: "Sin datos de contacto",
    propose: "Proponer un intercambio",
    proposed: "Intercambio propuesto",
  },
  communaute: {
    title: (ville) => `Comunidad de ${ville}`,
    noMessages: "Aún no hay mensajes: empieza la conversación.",
    placeholder: "Escribe un mensaje…",
    send: "Enviar",
    anonyme: "Anónimo",
    groupNotFound: "No hay ningún grupo para esta ciudad.",
    reply: "Responder",
    replyingTo: (nom) => `Respuesta a ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} respuestas` : `${count} respuesta`),
  },
  freeDays: {
    title: "Entrada gratuita esta semana",
    fromHour: (hour) => `desde las ${hour}:00`,
    reservationRequired: "reserva obligatoria",
    reservationRecommended: "reserva recomendada",
    emailSubject: (ville) => `Entrada gratuita en ${ville} esta semana — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} evento${count > 1 ? "s" : ""} en ${ville} esta semana — Kamissa`,
    greeting: (nom) => `Hola, ${nom}:`,
    intro: (ville) => `Estos son los eventos en ${ville} para los próximos 7 días:`,
    sectionOpening: "Inauguraciones de la semana",
    sectionOnView: "Todavía en cartel",
    sectionLastChance: "Última oportunidad",
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} ${matches > 1 ? "personas nuevas encajan" : "persona nueva encaja"} con lo que buscas`);
      }
      if (messages > 0) {
        parts.push(`${messages} mensaje${messages > 1 ? "s nuevos" : " nuevo"} en el grupo de ${ville}`);
      }
      return parts.join(", y ");
    },
  },
  moderation: {
    title: "Moderación",
    empty: "No hay eventos pendientes.",
    publish: "Publicar",
    reject: "Rechazar",
    rejectConfirm: "¿Rechazar y eliminar este evento? No se puede deshacer.",
    submittedBy: (nom) => `Propuesto por ${nom}`,
    loadError: (message) => `Problema al cargar las propuestas (${message}).`,
    edit: "Editar",
    saved: "Cambios guardados.",
    editingAsModerator: "Estás editando este evento como moderador/a: su estado no cambia.",
    source: "Fuente",
    reports: {
      title: "Denuncias",
      empty: "No hay denuncias.",
      reported: "Perfil denunciado",
      by: (nom) => `por ${nom}`,
      resolve: "Marcar como tratada",
    },
    shops: {
      title: "Tiendas pendientes",
      empty: "No hay tiendas pendientes de revisión.",
      rejectConfirm: "¿Rechazar y eliminar esta tienda? No se puede deshacer.",
    },
    moderators: {
      title: "Moderadores",
      intro: "Un moderador valida eventos y tiendas, lee las denuncias y puede nombrar a otros moderadores.",
      you: "(tú)",
      searchPlaceholder: "Buscar un miembro por su nombre",
      noResult: "Ningún miembro encontrado.",
      promote: "Nombrar moderador/a",
      demote: "Retirar",
      already: "Ya es moderador/a",
      promoteConfirm: (nom: string) => `¿Nombrar a ${nom} moderador/a? Podrá publicar, rechazar y nombrar a otros moderadores.`,
      demoteConfirm: (nom: string) => `¿Retirar el rol de moderador/a a ${nom}?`,
    },
  },
  portfolio: {
    title: "Mi portafolio",
    addTitle: "Añadir una obra",
    addPiece: "Añadir una obra",
    titre: "Título",
    technique: "Técnica",
    annee: "Año",
    image: "Imagen",
    add: "Añadir",
    empty: "Tu portafolio está vacío: añade tu primera obra.",
    delete: "Eliminar",
    private: "Portafolio privado",
    pdfTitle: "Portafolio completo (PDF)",
    pdfHint: "¿Ya tienes un portafolio maquetado? Adjúntalo en PDF (20 MB máx.). Sigue el ajuste público / privado de tu portafolio.",
    pdfUpload: "Subir un PDF",
    pdfReplace: "Sustituir",
    pdfRemove: "Quitar",
    pdfView: "Ver el portafolio (PDF)",
    pdfInvalid: "Este archivo no es un PDF.",
    pdfTooLarge: "Este PDF supera los 20 MB. Expórtalo en calidad «pantalla» o «web» para aligerarlo.",
  },
  posts: {
    title: "Mis publicaciones",
    legende: "Pie de foto",
    media: "Foto o vídeo",
    mediaHint: "Vídeo: MP4 o MOV, 30 MB máx. (unos 30 a 45 segundos).",
    videoUploading: "Subiendo tu vídeo: no cierres esta página.",
    publish: "Publicar",
    empty: "Aún no hay nada: publica tu primera foto.",
    comments: "Comentarios",
    addComment: "Escribe un comentario…",
    send: "Enviar",
    delete: "Eliminar",
    private: "Publicaciones privadas",
  },
  library: {
    title: "Biblioteca privada",
    subtitle: "Tu espacio personal, nunca compartido.",
    titre: "Título",
    contenu: "Contenido",
    image: "Imagen",
    add: "Añadir",
    empty: "Tu biblioteca está vacía: guarda aquí lo que quieras solo para ti.",
    delete: "Eliminar",
  },
  artiste: {
    directory: "Artistas",
    follow: "Seguir",
    unfollow: "Dejar de seguir",
    portfolio: "Portafolio",
    posts: "Publicaciones",
    followers: (count) => `${count} seguidor${count > 1 ? "es" : ""}`,
    following: (count) => `${count} siguiendo`,
    notFound: "Perfil no encontrado.",
    verified: "Cuenta verificada",
  },
  shops: {
    title: "Tiendas de material",
    addShop: "Añadir una tienda",
    nom: "Nombre",
    adresse: "Dirección",
    description: "Descripción",
    lien: "Enlace",
    invalidLink: "Este enlace no es una dirección web válida (por ejemplo: https://tienda.es).",
    add: "Añadir",
    empty: "Aún no hay tiendas.",
    delete: "Eliminar",
    tabList: "Lista",
    tabMap: "Mapa",
    disciplineLabel: "Disciplina",
    submitPending: "¡Gracias! Tu tienda aparecerá cuando un moderador la valide.",
    loginToPropose: "para proponer una tienda.",
    searchPlaceholder: "Buscar una tienda…",
    allCategories: "Todas las categorías",
  },
  calendar: {
    tab: "Calendario",
    today: "Hoy",
  },
  safety: {
    block: "Bloquear",
    blockConfirm: "¿Bloquear a esta persona? Ya no verás su perfil ni su contenido, y no podrá contactarte.",
    blocked: "Bloqueado",
    unblock: "Desbloquear",
    report: "Denunciar",
    reportTitle: "Denunciar",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Comportamiento inapropiado",
    reportReasonImpersonation: "Suplantación de identidad",
    reportReasonOther: "Otro",
    reportDescriptionPlaceholder: "Detalles (opcional)",
    reportSubmit: "Enviar la denuncia",
    reportSent: "Denuncia enviada, gracias.",
    cancel: "Cancelar",
    blockedUsersTitle: "Usuarios bloqueados",
    noBlockedUsers: "Nadie bloqueado: buena señal.",
  },
  account: {
    exportData: "Descargar mis datos",
    exportHint: "Perfil, publicaciones, eventos propuestos y guardados, en JSON.",
    exportButton: "Descargar",
    deleteAccount: "Eliminar mi cuenta",
    deleteWarning: "Es definitivo: tus datos (perfil, publicaciones, portafolio, biblioteca privada, mensajes) se borrarán para siempre. ¿Quieres continuar?",
    deleteConfirmLabel: (word) => `Escribe ${word} para confirmar`,
    deleteConfirmWord: "ELIMINAR",
    deleteButton: "Eliminar definitivamente",
    deleteError: "No ha funcionado: inténtalo de nuevo o escríbenos.",
  },
  onboarding: {
    stepLabel: (step, total) => `Paso ${step} de ${total}`,
    back: "Atrás",
    next: "Continuar",
    skip: "Saltar",
    finish: "¡Vamos!",
    saveError: "Algo ha fallado, inténtalo de nuevo.",
    step1Title: "¿Cuál es tu ciudad principal?",
    step1Hint: "Te mostraremos primero los eventos de esta ciudad.",
    step2Title: "¿Qué disciplinas practicas?",
    step2Hint: "Elige al menos una.",
    step3Title: "¿Qué tipo de perfil tienes?",
    step4Title: "¿Qué buscas?",
    step4Hint: "Opcional: sirve para sugerirte contactos relevantes.",
    step5Title: "¡Todo listo!",
    step5Intro: "Cada semana recibirás un correo con los próximos eventos de tu ciudad, algo así:",
    step5ExampleEvents: [
      "Inauguración · lunes 27 de julio, 20:00 — Lignes de fuite",
      "Taller · miércoles 29 de julio, 14:00 — Taille directe sur pierre",
      "Exposición · sábado 1 de agosto, 11:00 — Résidences croisées",
    ],
  },
};

export const de: Dictionary = {
  authEmail: {
    resetSubject: "Setze dein Kamissa-Passwort zurück",
    resetTitle: "Passwort zurücksetzen",
    resetBody: "Du hast angefordert, dein Kamissa-Passwort zurückzusetzen. Klicke auf den Button unten, um ein neues zu wählen. Der Link funktioniert einmal und läuft nach einer Stunde ab.",
    resetButton: "Neues Passwort wählen",
    resetIgnore: "Wenn du das nicht angefordert hast, ignoriere diese E-Mail: Dein Passwort bleibt unverändert.",
    signupSubject: "Bestätige dein Kamissa-Konto",
    signupTitle: "Willkommen bei Kamissa",
    signupBody: "Ein letzter Schritt: Bestätige deine E-Mail-Adresse, um dein Konto zu aktivieren.",
    signupButton: "E-Mail bestätigen",
    signupIgnore: "Wenn du kein Konto erstellt hast, ignoriere diese E-Mail.",
    codeSubject: "Dein Kamissa-Code",
    codeBody: "Hier ist dein Bestätigungscode für Kamissa. Er läuft nach einer Stunde ab.",
  },
  villeLabels: { Paris: "Paris", Athènes: "Athen", Amsterdam: "Amsterdam" },
  eventTypeLabels: {
    vernissage: "Vernissage",
    expo: "Ausstellung",
    workshop: "Workshop",
    open_call: "Open Call",
    residency: "Residenz",
    annonce: "Anzeige",
  },
  announcementSubtypeLabels: {
    oeuvre: "Kunstwerk",
    materiel: "Material",
    atelier: "Atelier",
  },
  profileTypeLabels: {
    artiste_pro: "Professionelle:r Künstler:in",
    amateur: "Hobbykünstler:in",
    galerie: "Galerie",
    institution: "Institution",
    curateur: "Kurator:in",
  },
  matchingTagLabels: {
    atelier_partage: "Geteiltes Atelier",
    collaborations: "Kooperationen",
    mentorat: "Mentoring",
  },
  disciplineLabels: {
    Peinture: "Malerei",
    Sculpture: "Bildhauerei",
    Performance: "Performance",
    Multidisciplinaire: "Interdisziplinär",
    Poterie: "Keramik",
    Broderie: "Stickerei",
    Costumes: "Kostüme",
  },
  coutLabels: {
    gratuit: "Kostenlos",
    payant: "Kostenpflichtig",
  },
  nav: {
    evenements: "Events",
    matching: "Matching",
    communaute: "Community",
    profil: "Profil",
    moderation: "Moderation",
    connexion: "Anmelden",
    deconnexion: "Abmelden",
  },
  common: {
    loading: "Lädt…",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    profileNotFound: "Profil nicht gefunden.",
    imageUnsupported: "Dieses Foto kann nicht gelesen werden (RAW/DNG oder nicht unterstütztes Format). Wähle ein JPEG- oder PNG-Foto oder schalte ProRAW in der Kamera deines iPhones aus.",
    imageTooLarge: "Dieses Foto ist auch verkleinert zu groß. Wähle ein leichteres Bild.",
    videoUnsupported: "Dieses Videoformat wird nicht unterstützt. Verwende ein MP4- oder MOV-Video.",
    videoTooLarge: "Dieses Video ist größer als 30 MB (etwa 30 Sekunden mit dem Handy in 1080p, 45 Sekunden in 720p). Kürze es oder filme in 720p oder 1080p statt in 4K.",
    public: "Öffentlich",
    prive: "Privat",
    loadMore: "Mehr laden",
    share: "Teilen",
    allCities: "Alle Städte",
  },
  shareMenu: {
    label: "Teilen über",
    copyLink: "Link kopieren",
    email: "E-Mail",
    more: "Andere Apps…",
  },
  toast: {
    linkCopied: "Link kopiert ✓",
    eventAdded: "Event hinzugefügt ✓",
    shopAdded: "Laden hinzugefügt ✓",
  },
  profileBanner: {
    message: "Vervollständige dein Profil, um in der Community sichtbar zu sein.",
    cta: "Vervollständigen",
  },
  notifications: {
    title: "Benachrichtigungen",
    empty: "Noch keine Benachrichtigungen.",
    markAllRead: "Alle als gelesen markieren",
    typeFollower: (nom) => `${nom} folgt dir jetzt.`,
    typeMatch: (nom) => `${nom} schlägt dir einen Austausch vor.`,
    typeComment: (nom) => `${nom} hat deinen Beitrag kommentiert.`,
    prefsTitle: "Benachrichtigungen",
    prefsFollowers: "Neue Follower",
    prefsMatching: "Matching-Vorschläge",
    prefsComments: "Kommentare zu meinen Beiträgen",
  },
  modal: {
    addEventTitle: "Ein Event hinzufügen",
    addShopTitle: "Einen Laden hinzufügen",
    close: "Schließen",
  },
  evenements: {
    tabTous: "Alle",
    tabMes: "Meine Events",
    tabCarte: "Karte",
    proposer: "Event vorschlagen",
    searchPlaceholder: "Ein Event suchen…",
    filtersButton: "Filter",
    tousTypes: "Alle Arten",
    toutesDisciplines: "Alle Disziplinen",
    tousCouts: "Alle",
    loadError: (message) => `Problem beim Laden der Events (${message}). Versuch es gleich noch einmal.`,
    noResults: "Nichts passt zu diesen Filtern. Entferne einen oder zwei.",
    loginToSee: "um deine Events zu sehen.",
    loginLink: "Melde dich an",
    jeViens: "Ich komme",
    sauvegardes: "Gespeichert",
    noneYet: "Hier ist noch nichts. Schau bald wieder vorbei oder füge als Erste:r etwas hinzu.",
    mesSoumissions: "Meine Vorschläge",
    noSubmissions: "Du hast noch nichts vorgeschlagen.",
    statutEnAttente: "Wird geprüft",
    statutPublie: "Veröffentlicht",
    editLink: "Bearbeiten",
    withdrawLink: "Zurückziehen",
    withdrawConfirm: "Dieses Event zurückziehen? Das lässt sich nicht rückgängig machen.",
    greeting: (hour, nom) =>
      hour < 12 ? `Guten Morgen, ${nom} 👋` : hour < 18 ? `Guten Tag, ${nom} 👋` : `Guten Abend, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} Event${count > 1 ? "s" : ""} diese Woche in ${ville}`,
    highlightGoing: (titre, date) => `Nächstes Event: ${titre} · ${date}`,
    highlightMatch: "Neuer Matching-Vorschlag:",
    tagline: "Kunst überall, jederzeit.",
    until: (date) => `Bis ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Guten Morgen, ${nom}` : hour < 18 ? `Guten Tag, ${nom}` : `Guten Abend, ${nom}`),
    thisWeekLabel: (count, ville) => `Event${count > 1 ? "s" : ""} diese Woche in ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Speichern",
    sauvegarde: "Gespeichert ✓",
    jeViens: "Ich komme",
    jeViensActif: "Ich komme ✓",
    loginToSave: "Zum Speichern anmelden",
  },
  eventDetail: {
    back: "Zurück zu den Events",
    loadError: (message) => `Problem beim Laden dieses Events (${message}). Noch einmal versuchen?`,
    annonceDisclaimer:
      "Anzeige unter Privatpersonen: Die Abwicklung erfolgt direkt mit der Person, außerhalb der App.",
    addToGoogleCalendar: "Google Kalender",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names}: ${count > 1 ? "Personen, denen du folgst, kommen" : "eine Person, der du folgst, kommt"}.`,
  },
  auth: {
    seConnecter: "Anmelden",
    sInscrire: "Registrieren",
    email: "E-Mail",
    motDePasse: "Passwort",
    nom: "Name",
    motDePasseOublie: "Passwort vergessen?",
    resetInstructions: "Gib deine E-Mail-Adresse ein, wir schicken dir einen Link, um ein neues Passwort zu wählen.",
    envoyerLeLien: "Link senden",
    resetEmailSent: "Falls ein Konto mit dieser Adresse existiert, wurde gerade ein Link zum Zurücksetzen gesendet.",
    accountCreated: "Konto erstellt! Schau in dein Postfach, um deine Adresse zu bestätigen, bevor du dich anmeldest.",
    accountExists: "Mit dieser E-Mail-Adresse gibt es bereits ein Konto. Melde dich an oder klicke auf „Passwort vergessen?“, wenn du es nicht mehr weißt.",
    linkInvalid: "Dieser Link ist abgelaufen oder wurde schon benutzt. Fordere eine neue E-Mail an: Klicke auf „Passwort vergessen?“ oder registriere dich erneut.",
    resendConfirmation: "Keine E-Mail bekommen?",
    resendConfirmationSent: "Bestätigungs-E-Mail erneut gesendet. Schau in dein Postfach.",
    acceptTermsPrefix: "Ich akzeptiere die ",
    acceptTermsCgu: "Nutzungsbedingungen",
    acceptTermsAnd: " und die ",
    acceptTermsPrivacy: "Datenschutzerklärung",
  },
  resetPassword: {
    title: "Neues Passwort",
    nouveauMotDePasse: "Neues Passwort",
    confirmerMotDePasse: "Passwort bestätigen",
    submit: "Passwort speichern",
    mismatch: "Die Passwörter stimmen nicht überein. Versuch es noch einmal.",
  },
  profil: {
    title: "Mein Profil",
    nom: "Name",
    ville: "Stadt",
    typeProfil: "Profiltyp",
    disciplines: "Disziplinen",
    bio: "Bio",
    jeCherche: "Ich suche",
    emailContact: "Kontakt-E-Mail",
    emailContactHint: "(optional, für andere Künstler:innen sichtbar)",
    emailContactPlaceholder: "Leer lassen, wenn du nicht kontaktiert werden möchtest",
    saved: "Gespeichert. Dein Profil ist aktuell.",
    save: "Speichern",
    postsLabel: "Beiträge",
    followersLabel: "Follower",
    followingLabel: "Folgt",
    postsSubtitle: "Was du nebenbei teilst",
    portfolioSubtitle: "Deine ausgewählten Arbeiten, ein professionelles Schaufenster",
    settingsTitle: "Profileinstellungen",
    settingsLink: "Einstellungen",
    accountSectionTitle: "Konto",
    contactSectionTitle: "Kontakt",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "Benutzername, ohne @",
    languageLabel: "Sprache",
    weeklyEmailTitle: "Deine wöchentliche E-Mail",
    weeklyEmailToggle: "Die wöchentliche E-Mail erhalten",
    legalLinksTitle: "Rechtliche Informationen",
    mentionsLegales: "Impressum (Mentions légales)",
    confidentialite: "Datenschutzerklärung",
    cgu: "Nutzungsbedingungen",
  },
  submission: {
    title: "Ein Event vorschlagen",
    subtitle: "Dein Vorschlag wird geprüft, bevor er im Kalender erscheint.",
    titre: "Titel",
    description: "Beschreibung",
    lieu: "Ort",
    heureLocale: (ville, tz) => `Ortszeit in ${ville} (${tz}).`,
    dateFinLabel: "Enddatum (optional)",
    dateFinHint: "Die Ausstellung bleibt bis zu diesem Datum sichtbar.",
    annonceDisclaimer:
      "Die Abwicklung (Zahlung, Tausch) erfolgt direkt zwischen euch, außerhalb der App: Wir sind nicht beteiligt.",
    submitted: "Gesendet! Wir schauen kurz drüber, bevor es online geht.",
    submittedTrusted: "Sofort veröffentlicht: Dank deiner bisherigen Vorschläge giltst du als vertrauenswürdig.",
    submit: "Senden",
    repeatWeekly: "Jede Woche wiederholen",
    repeatCountLabel: "Anzahl der Termine (einschließlich diesem)",
    repeatHint: "Jeder Termin wird einzeln geprüft.",
    coutLabel: "Preis",
    coutPlaceholder: "— Auswählen —",
    coutDetailPlaceholder: "Details (optional), z. B. 50 € Anmeldegebühr",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? (count > 1 ? "Läden" : "Laden") : count > 1 ? "Events" : "Event";
      return count > 1
        ? `${count} ${nom} ohne genauen Standort: Du findest sie in der Liste.`
        : `${count} ${nom} ohne genauen Standort: Du findest es in der Liste.`;
    },
  },
  matching: {
    title: "Matching-Vorschläge",
    subtitle: "Gleiche Stadt, eine gemeinsame Disziplin und ein gemeinsamer „Ich suche“-Tag.",
    needTag: "Füge deinem Profil mindestens einen „Ich suche“-Tag hinzu, um Vorschläge zu sehen.",
    noResults: "Noch niemand vorzuschlagen. Schau bald wieder vorbei.",
    contact: "Kontakt",
    noContact: "Keine Kontaktdaten angegeben",
    propose: "Einen Austausch vorschlagen",
    proposed: "Austausch vorgeschlagen",
  },
  communaute: {
    title: (ville) => `Community ${ville}`,
    noMessages: "Noch keine Nachrichten. Starte das Gespräch.",
    placeholder: "Schreib eine Nachricht…",
    send: "Senden",
    anonyme: "Anonym",
    groupNotFound: "Keine Gruppe für diese Stadt gefunden.",
    reply: "Antworten",
    replyingTo: (nom) => `Antwort an ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} Antworten` : `${count} Antwort`),
  },
  freeDays: {
    title: "Freier Eintritt diese Woche",
    fromHour: (hour) => `ab ${hour}:00 Uhr`,
    reservationRequired: "Reservierung erforderlich",
    reservationRecommended: "Reservierung empfohlen",
    emailSubject: (ville) => `Freier Eintritt in ${ville} diese Woche — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} Event${count > 1 ? "s" : ""} in ${ville} diese Woche — Kamissa`,
    greeting: (nom) => `Hallo ${nom},`,
    intro: (ville) => `Hier sind die Events in ${ville} für die nächsten 7 Tage:`,
    sectionOpening: "Eröffnungen der Woche",
    sectionOnView: "Noch zu sehen",
    sectionLastChance: "Letzte Gelegenheit",
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} ${matches > 1 ? "neue Personen passen" : "neue Person passt"} zu dem, was du suchst`);
      }
      if (messages > 0) {
        parts.push(`${messages} neue Nachricht${messages > 1 ? "en" : ""} in der Gruppe ${ville}`);
      }
      return parts.join(", und ");
    },
  },
  moderation: {
    title: "Moderation",
    empty: "Keine Events in Prüfung.",
    publish: "Veröffentlichen",
    reject: "Ablehnen",
    rejectConfirm: "Dieses Event ablehnen und löschen? Das lässt sich nicht rückgängig machen.",
    submittedBy: (nom) => `Vorgeschlagen von ${nom}`,
    loadError: (message) => `Problem beim Laden der Vorschläge (${message}).`,
    edit: "Bearbeiten",
    saved: "Änderungen gespeichert.",
    editingAsModerator: "Du bearbeitest dieses Event als Moderator:in: Sein Status bleibt unverändert.",
    source: "Quelle",
    reports: {
      title: "Meldungen",
      empty: "Keine Meldungen.",
      reported: "Gemeldetes Profil",
      by: (nom) => `von ${nom}`,
      resolve: "Als erledigt markieren",
    },
    shops: {
      title: "Läden in Prüfung",
      empty: "Keine Läden in Prüfung.",
      rejectConfirm: "Diesen Laden ablehnen und löschen? Das lässt sich nicht rückgängig machen.",
    },
    moderators: {
      title: "Moderator:innen",
      intro: "Moderator:innen geben Events und Läden frei, lesen Meldungen und können weitere Moderator:innen ernennen.",
      you: "(du)",
      searchPlaceholder: "Ein Mitglied nach Namen suchen",
      noResult: "Kein Mitglied gefunden.",
      promote: "Zur Moderation ernennen",
      demote: "Entfernen",
      already: "Bereits Moderator:in",
      promoteConfirm: (nom: string) => `${nom} zur Moderation ernennen? Die Person kann dann veröffentlichen, ablehnen und weitere Moderator:innen ernennen.`,
      demoteConfirm: (nom: string) => `${nom} die Moderationsrolle entziehen?`,
    },
  },
  portfolio: {
    title: "Mein Portfolio",
    addTitle: "Eine Arbeit hinzufügen",
    addPiece: "Eine Arbeit hinzufügen",
    titre: "Titel",
    technique: "Technik",
    annee: "Jahr",
    image: "Bild",
    add: "Hinzufügen",
    empty: "Dein Portfolio ist leer. Füge deine erste Arbeit hinzu.",
    delete: "Löschen",
    private: "Privates Portfolio",
    pdfTitle: "Vollständiges Portfolio (PDF)",
    pdfHint: "Du hast schon ein gestaltetes Portfolio? Füge es als PDF hinzu (max. 20 MB). Es folgt der Einstellung öffentlich / privat deines Portfolios.",
    pdfUpload: "Ein PDF hochladen",
    pdfReplace: "Ersetzen",
    pdfRemove: "Entfernen",
    pdfView: "Portfolio ansehen (PDF)",
    pdfInvalid: "Diese Datei ist kein PDF.",
    pdfTooLarge: "Dieses PDF ist größer als 20 MB. Exportiere es in der Qualität „Bildschirm“ oder „Web“, um es zu verkleinern.",
  },
  posts: {
    title: "Meine Beiträge",
    legende: "Bildunterschrift",
    media: "Foto oder Video",
    mediaHint: "Video: MP4 oder MOV, max. 30 MB (etwa 30 bis 45 Sekunden).",
    videoUploading: "Dein Video wird hochgeladen: Lass diese Seite geöffnet.",
    publish: "Posten",
    empty: "Noch nichts zu sehen. Poste dein erstes Foto.",
    comments: "Kommentare",
    addComment: "Schreib einen Kommentar…",
    send: "Senden",
    delete: "Löschen",
    private: "Private Beiträge",
  },
  library: {
    title: "Private Bibliothek",
    subtitle: "Dein persönlicher Bereich, nie geteilt.",
    titre: "Titel",
    contenu: "Inhalt",
    image: "Bild",
    add: "Hinzufügen",
    empty: "Deine Bibliothek ist leer. Bewahre hier auf, was nur für dich ist.",
    delete: "Löschen",
  },
  artiste: {
    directory: "Künstler:innen",
    follow: "Folgen",
    unfollow: "Nicht mehr folgen",
    portfolio: "Portfolio",
    posts: "Beiträge",
    followers: (count) => `${count} Follower`,
    following: (count) => `${count} folgt`,
    notFound: "Profil nicht gefunden.",
    verified: "Verifiziertes Konto",
  },
  shops: {
    title: "Läden für Künstlerbedarf",
    addShop: "Einen Laden hinzufügen",
    nom: "Name",
    adresse: "Adresse",
    description: "Beschreibung",
    lien: "Link",
    invalidLink: "Dieser Link ist keine gültige Webadresse (zum Beispiel: https://laden.de).",
    add: "Hinzufügen",
    empty: "Noch keine Läden eingetragen.",
    delete: "Löschen",
    tabList: "Liste",
    tabMap: "Karte",
    disciplineLabel: "Disziplin",
    submitPending: "Danke! Dein Laden erscheint, sobald eine Moderatorin oder ein Moderator ihn freigibt.",
    loginToPropose: "um einen Laden vorzuschlagen.",
    searchPlaceholder: "Einen Laden suchen…",
    allCategories: "Alle Kategorien",
  },
  calendar: {
    tab: "Kalender",
    today: "Heute",
  },
  safety: {
    block: "Blockieren",
    blockConfirm: "Diese Person blockieren? Du siehst ihr Profil und ihre Inhalte nicht mehr, und sie kann dich nicht mehr kontaktieren.",
    blocked: "Blockiert",
    unblock: "Entsperren",
    report: "Melden",
    reportTitle: "Melden",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Unangemessenes Verhalten",
    reportReasonImpersonation: "Identitätsbetrug",
    reportReasonOther: "Sonstiges",
    reportDescriptionPlaceholder: "Details (optional)",
    reportSubmit: "Meldung senden",
    reportSent: "Meldung gesendet, danke.",
    cancel: "Abbrechen",
    blockedUsersTitle: "Blockierte Nutzer:innen",
    noBlockedUsers: "Niemand blockiert: ein gutes Zeichen.",
  },
  account: {
    exportData: "Meine Daten herunterladen",
    exportHint: "Profil, Beiträge, vorgeschlagene und gespeicherte Events, als JSON.",
    exportButton: "Herunterladen",
    deleteAccount: "Mein Konto löschen",
    deleteWarning: "Das ist endgültig: Deine Daten (Profil, Beiträge, Portfolio, private Bibliothek, Nachrichten) sind danach weg. Trotzdem fortfahren?",
    deleteConfirmLabel: (word) => `Gib ${word} ein, um zu bestätigen`,
    deleteConfirmWord: "LÖSCHEN",
    deleteButton: "Endgültig löschen",
    deleteError: "Das hat nicht geklappt. Versuch es noch einmal oder schreib uns.",
  },
  onboarding: {
    stepLabel: (step, total) => `Schritt ${step} von ${total}`,
    back: "Zurück",
    next: "Weiter",
    skip: "Überspringen",
    finish: "Los geht's",
    saveError: "Etwas ist schiefgelaufen, versuch es noch einmal.",
    step1Title: "In welcher Stadt bist du vor allem aktiv?",
    step1Hint: "Wir zeigen dir zuerst die Events dieser Stadt.",
    step2Title: "Welche Disziplinen übst du aus?",
    step2Hint: "Wähle mindestens eine.",
    step3Title: "Welche Art von Profil hast du?",
    step4Title: "Was suchst du?",
    step4Hint: "Optional: hilft uns, dir passende Kontakte vorzuschlagen.",
    step5Title: "Alles bereit!",
    step5Intro: "Jede Woche bekommst du eine E-Mail mit den kommenden Events in deiner Stadt, etwa so:",
    step5ExampleEvents: [
      "Vernissage · Montag, 27. Juli, 20:00 Uhr — Lignes de fuite",
      "Workshop · Mittwoch, 29. Juli, 14:00 Uhr — Taille directe sur pierre",
      "Ausstellung · Samstag, 1. August, 11:00 Uhr — Résidences croisées",
    ],
  },
};

export const it: Dictionary = {
  authEmail: {
    resetSubject: "Reimposta la tua password di Kamissa",
    resetTitle: "Reimposta la password",
    resetBody: "Hai chiesto di reimpostare la tua password di Kamissa. Clicca sul pulsante qui sotto per sceglierne una nuova. Il link funziona una sola volta e scade dopo un'ora.",
    resetButton: "Scegli una nuova password",
    resetIgnore: "Se non l'hai chiesto tu, ignora questa email: la tua password non cambierà.",
    signupSubject: "Conferma il tuo account Kamissa",
    signupTitle: "Benvenuto/a su Kamissa",
    signupBody: "Ultimo passo: conferma il tuo indirizzo email per attivare l'account.",
    signupButton: "Conferma la mia email",
    signupIgnore: "Se non hai creato un account, ignora questa email.",
    codeSubject: "Il tuo codice Kamissa",
    codeBody: "Ecco il tuo codice di verifica Kamissa. Scade dopo un'ora.",
  },
  villeLabels: { Paris: "Parigi", Athènes: "Atene", Amsterdam: "Amsterdam" },
  eventTypeLabels: {
    vernissage: "Inaugurazione",
    expo: "Mostra",
    workshop: "Laboratorio",
    open_call: "Open call",
    residency: "Residenza",
    annonce: "Annuncio",
  },
  announcementSubtypeLabels: {
    oeuvre: "Opera",
    materiel: "Materiale",
    atelier: "Studio",
  },
  profileTypeLabels: {
    artiste_pro: "Artista professionista",
    amateur: "Artista amatoriale",
    galerie: "Galleria",
    institution: "Istituzione",
    curateur: "Curatore/curatrice",
  },
  matchingTagLabels: {
    atelier_partage: "Studio condiviso",
    collaborations: "Collaborazioni",
    mentorat: "Mentoring",
  },
  disciplineLabels: {
    Peinture: "Pittura",
    Sculpture: "Scultura",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinare",
    Poterie: "Ceramica",
    Broderie: "Ricamo",
    Costumes: "Costumi",
  },
  coutLabels: {
    gratuit: "Gratis",
    payant: "A pagamento",
  },
  nav: {
    evenements: "Eventi",
    matching: "Matching",
    communaute: "Community",
    profil: "Profilo",
    moderation: "Moderazione",
    connexion: "Accedi",
    deconnexion: "Esci",
  },
  common: {
    loading: "Caricamento…",
    save: "Salva",
    cancel: "Annulla",
    delete: "Elimina",
    profileNotFound: "Profilo non trovato.",
    imageUnsupported: "Impossibile leggere questa foto (RAW/DNG o formato non supportato). Scegli una foto JPEG o PNG, oppure disattiva ProRAW nella fotocamera del tuo iPhone.",
    imageTooLarge: "Questa foto è troppo pesante, anche ridimensionata. Scegli un'immagine più leggera.",
    videoUnsupported: "Questo formato video non è supportato. Usa un video MP4 o MOV.",
    videoTooLarge: "Questo video supera i 30 MB (circa 30 secondi girati con il telefono in 1080p, 45 secondi in 720p). Accorcialo o gira in 720p o 1080p invece che in 4K.",
    public: "Pubblico",
    prive: "Privato",
    loadMore: "Carica altro",
    share: "Condividi",
    allCities: "Tutte le città",
  },
  shareMenu: {
    label: "Condividi tramite",
    copyLink: "Copia il link",
    email: "Email",
    more: "Altre app…",
  },
  toast: {
    linkCopied: "Link copiato ✓",
    eventAdded: "Evento aggiunto ✓",
    shopAdded: "Negozio aggiunto ✓",
  },
  profileBanner: {
    message: "Completa il tuo profilo per essere visibile nella Community.",
    cta: "Completa",
  },
  notifications: {
    title: "Notifiche",
    empty: "Ancora nessuna notifica.",
    markAllRead: "Segna tutto come letto",
    typeFollower: (nom) => `${nom} ha iniziato a seguirti.`,
    typeMatch: (nom) => `${nom} ti propone uno scambio.`,
    typeComment: (nom) => `${nom} ha commentato il tuo post.`,
    prefsTitle: "Notifiche",
    prefsFollowers: "Nuovi follower",
    prefsMatching: "Suggerimenti di matching",
    prefsComments: "Commenti ai miei post",
  },
  modal: {
    addEventTitle: "Aggiungi un evento",
    addShopTitle: "Aggiungi un negozio",
    close: "Chiudi",
  },
  evenements: {
    tabTous: "Tutti",
    tabMes: "I miei eventi",
    tabCarte: "Mappa",
    proposer: "Proponi un evento",
    searchPlaceholder: "Cerca un evento…",
    filtersButton: "Filtri",
    tousTypes: "Tutti i tipi",
    toutesDisciplines: "Tutte le discipline",
    tousCouts: "Tutti",
    loadError: (message) => `Problema nel caricamento degli eventi (${message}): riprova tra poco.`,
    noResults: "Nessun risultato con questi filtri: prova a toglierne uno o due.",
    loginToSee: "per vedere i tuoi eventi.",
    loginLink: "Accedi",
    jeViens: "Ci vado",
    sauvegardes: "Salvati",
    noneYet: "Ancora niente qui: torna presto, o aggiungi tu il primo.",
    mesSoumissions: "Le mie proposte",
    noSubmissions: "Non hai ancora proposto nulla.",
    statutEnAttente: "In revisione",
    statutPublie: "Pubblicato",
    editLink: "Modifica",
    withdrawLink: "Ritira",
    withdrawConfirm: "Ritirare questo evento? L'operazione non si può annullare.",
    greeting: (hour, nom) =>
      hour < 12 ? `Buongiorno, ${nom} 👋` : hour < 18 ? `Buon pomeriggio, ${nom} 👋` : `Buonasera, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} event${count > 1 ? "i" : "o"} questa settimana a ${ville}`,
    highlightGoing: (titre, date) => `Prossimo evento: ${titre} · ${date}`,
    highlightMatch: "Nuovo suggerimento di matching:",
    tagline: "Arte ovunque, sempre.",
    until: (date) => `Fino al ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Buongiorno, ${nom}` : hour < 18 ? `Buon pomeriggio, ${nom}` : `Buonasera, ${nom}`),
    thisWeekLabel: (count, ville) => `event${count > 1 ? "i" : "o"} questa settimana a ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Salva",
    sauvegarde: "Salvato ✓",
    jeViens: "Ci vado",
    jeViensActif: "Ci vado ✓",
    loginToSave: "Accedi per salvare",
  },
  eventDetail: {
    back: "Torna agli eventi",
    loadError: (message) => `Problema nel caricamento di questo evento (${message}): riprovare?`,
    annonceDisclaimer:
      "Annuncio tra privati: la transazione avviene direttamente con la persona, fuori dall'app.",
    addToGoogleCalendar: "Google Calendar",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names}: ${count > 1 ? "persone che segui ci vanno" : "una persona che segui ci va"}.`,
  },
  auth: {
    seConnecter: "Accedi",
    sInscrire: "Registrati",
    email: "Email",
    motDePasse: "Password",
    nom: "Nome",
    motDePasseOublie: "Password dimenticata?",
    resetInstructions: "Inserisci la tua email, ti invieremo un link per scegliere una nuova password.",
    envoyerLeLien: "Invia il link",
    resetEmailSent: "Se esiste un account con questo indirizzo, abbiamo appena inviato un link di reimpostazione.",
    accountCreated: "Account creato! Controlla la tua casella di posta per confermare l'indirizzo prima di accedere.",
    accountExists: "Esiste già un account con questa email. Accedi, oppure clicca su «Password dimenticata?» se non la ricordi.",
    linkInvalid: "Questo link è scaduto o è già stato usato. Richiedi una nuova email: clicca su «Password dimenticata?» o registrati di nuovo.",
    resendConfirmation: "Non hai ricevuto l'email?",
    resendConfirmationSent: "Email di conferma inviata di nuovo: controlla la tua casella di posta.",
    acceptTermsPrefix: "Accetto le ",
    acceptTermsCgu: "condizioni d'uso",
    acceptTermsAnd: " e l'",
    acceptTermsPrivacy: "informativa sulla privacy",
  },
  resetPassword: {
    title: "Nuova password",
    nouveauMotDePasse: "Nuova password",
    confirmerMotDePasse: "Conferma la password",
    submit: "Salva la password",
    mismatch: "Le password non coincidono: riprova.",
  },
  profil: {
    title: "Il mio profilo",
    nom: "Nome",
    ville: "Città",
    typeProfil: "Tipo di profilo",
    disciplines: "Discipline",
    bio: "Bio",
    jeCherche: "Cerco",
    emailContact: "Email di contatto",
    emailContactHint: "(facoltativa, visibile agli altri artisti)",
    emailContactPlaceholder: "Lascia vuoto se non vuoi essere contattato/a",
    saved: "Salvato. Il tuo profilo è aggiornato.",
    save: "Salva",
    postsLabel: "Post",
    followersLabel: "Follower",
    followingLabel: "Seguiti",
    postsSubtitle: "Quello che condividi strada facendo",
    portfolioSubtitle: "Le tue opere scelte, una vetrina professionale",
    settingsTitle: "Impostazioni del profilo",
    settingsLink: "Impostazioni",
    accountSectionTitle: "Account",
    contactSectionTitle: "Contatto",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "nome utente, senza @",
    languageLabel: "Lingua",
    weeklyEmailTitle: "La tua email settimanale",
    weeklyEmailToggle: "Ricevi l'email settimanale",
    legalLinksTitle: "Informazioni legali",
    mentionsLegales: "Note legali (Mentions légales)",
    confidentialite: "Informativa sulla privacy",
    cgu: "Condizioni d'uso",
  },
  submission: {
    title: "Proponi un evento",
    subtitle: "La tua proposta verrà controllata prima di comparire in agenda.",
    titre: "Titolo",
    description: "Descrizione",
    lieu: "Luogo",
    heureLocale: (ville, tz) => `Ora locale di ${ville} (${tz}).`,
    dateFinLabel: "Data di fine (facoltativa)",
    dateFinHint: "La mostra resta visibile fino a questa data.",
    annonceDisclaimer:
      "La transazione (pagamento, scambio) avviene direttamente tra voi, fuori dall'app: non ce ne occupiamo.",
    submitted: "Inviato! Diamo un'occhiata prima di pubblicarlo.",
    submittedTrusted: "Pubblicato subito: grazie alle tue proposte precedenti sei un utente di fiducia.",
    submit: "Invia",
    repeatWeekly: "Ripeti ogni settimana",
    repeatCountLabel: "Numero di date (compresa questa)",
    repeatHint: "Ogni data viene controllata separatamente.",
    coutLabel: "Prezzo",
    coutPlaceholder: "— Scegli —",
    coutDetailPlaceholder: "Dettaglio (facoltativo), es. 50 € di iscrizione",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? (count > 1 ? "negozi" : "negozio") : count > 1 ? "eventi" : "evento";
      return count > 1
        ? `${count} ${nom} senza posizione precisa: li trovi nell'elenco.`
        : `${count} ${nom} senza posizione precisa: lo trovi nell'elenco.`;
    },
  },
  matching: {
    title: "Suggerimenti di matching",
    subtitle: "Stessa città, una disciplina in comune e un tag «cerco» in comune.",
    needTag: "Aggiungi almeno un tag «cerco» al tuo profilo per vedere i suggerimenti.",
    noResults: "Ancora nessuno da suggerire: torna presto.",
    contact: "Contatto",
    noContact: "Nessun contatto indicato",
    propose: "Proponi uno scambio",
    proposed: "Scambio proposto",
  },
  communaute: {
    title: (ville) => `Community di ${ville}`,
    noMessages: "Ancora nessun messaggio: inizia tu la conversazione.",
    placeholder: "Scrivi un messaggio…",
    send: "Invia",
    anonyme: "Anonimo",
    groupNotFound: "Nessun gruppo trovato per questa città.",
    reply: "Rispondi",
    replyingTo: (nom) => `Risposta a ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} risposte` : `${count} risposta`),
  },
  freeDays: {
    title: "Ingresso gratuito questa settimana",
    fromHour: (hour) => `dalle ${hour}:00`,
    reservationRequired: "prenotazione obbligatoria",
    reservationRecommended: "prenotazione consigliata",
    emailSubject: (ville) => `Ingresso gratuito a ${ville} questa settimana — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} event${count > 1 ? "i" : "o"} a ${ville} questa settimana — Kamissa`,
    greeting: (nom) => `Ciao ${nom},`,
    intro: (ville) => `Ecco gli eventi a ${ville} nei prossimi 7 giorni:`,
    sectionOpening: "Inaugurazioni della settimana",
    sectionOnView: "Ancora visibili",
    sectionLastChance: "Ultima occasione",
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} ${matches > 1 ? "nuove persone corrispondono" : "nuova persona corrisponde"} a ciò che cerchi`);
      }
      if (messages > 0) {
        parts.push(`${messages} nuov${messages > 1 ? "i messaggi" : "o messaggio"} nel gruppo di ${ville}`);
      }
      return parts.join(", e ");
    },
  },
  moderation: {
    title: "Moderazione",
    empty: "Nessun evento in attesa.",
    publish: "Pubblica",
    reject: "Rifiuta",
    rejectConfirm: "Rifiutare ed eliminare questo evento? L'operazione non si può annullare.",
    submittedBy: (nom) => `Proposto da ${nom}`,
    loadError: (message) => `Problema nel caricamento delle proposte (${message}).`,
    edit: "Modifica",
    saved: "Modifiche salvate.",
    editingAsModerator: "Stai modificando questo evento come moderatore/moderatrice: il suo stato non cambia.",
    source: "Fonte",
    reports: {
      title: "Segnalazioni",
      empty: "Nessuna segnalazione.",
      reported: "Profilo segnalato",
      by: (nom) => `da ${nom}`,
      resolve: "Segna come gestita",
    },
    shops: {
      title: "Negozi in attesa",
      empty: "Nessun negozio in attesa di revisione.",
      rejectConfirm: "Rifiutare ed eliminare questo negozio? L'operazione non si può annullare.",
    },
    moderators: {
      title: "Moderatori",
      intro: "Un moderatore approva eventi e negozi, legge le segnalazioni e può nominare altri moderatori.",
      you: "(tu)",
      searchPlaceholder: "Cerca un membro per nome",
      noResult: "Nessun membro trovato.",
      promote: "Nomina moderatore",
      demote: "Rimuovi",
      already: "Già moderatore",
      promoteConfirm: (nom: string) => `Nominare ${nom} moderatore? Potrà pubblicare, rifiutare e nominare altri moderatori.`,
      demoteConfirm: (nom: string) => `Togliere a ${nom} il ruolo di moderatore?`,
    },
  },
  portfolio: {
    title: "Il mio portfolio",
    addTitle: "Aggiungi un'opera",
    addPiece: "Aggiungi un'opera",
    titre: "Titolo",
    technique: "Tecnica",
    annee: "Anno",
    image: "Immagine",
    add: "Aggiungi",
    empty: "Il tuo portfolio è vuoto: aggiungi la tua prima opera.",
    delete: "Elimina",
    private: "Portfolio privato",
    pdfTitle: "Portfolio completo (PDF)",
    pdfHint: "Hai già un portfolio impaginato? Allegalo in PDF (max 20 MB). Segue l'impostazione pubblico / privato del tuo portfolio.",
    pdfUpload: "Carica un PDF",
    pdfReplace: "Sostituisci",
    pdfRemove: "Rimuovi",
    pdfView: "Vedi il portfolio (PDF)",
    pdfInvalid: "Questo file non è un PDF.",
    pdfTooLarge: "Questo PDF supera i 20 MB. Esportalo in qualità «schermo» o «web» per alleggerirlo.",
  },
  posts: {
    title: "I miei post",
    legende: "Didascalia",
    media: "Foto o video",
    mediaHint: "Video: MP4 o MOV, max 30 MB (circa 30–45 secondi).",
    videoUploading: "Caricamento del video in corso: tieni aperta questa pagina.",
    publish: "Pubblica",
    empty: "Ancora niente da vedere: pubblica la tua prima foto.",
    comments: "Commenti",
    addComment: "Scrivi un commento…",
    send: "Invia",
    delete: "Elimina",
    private: "Post privati",
  },
  library: {
    title: "Biblioteca privata",
    subtitle: "Il tuo spazio personale, mai condiviso.",
    titre: "Titolo",
    contenu: "Contenuto",
    image: "Immagine",
    add: "Aggiungi",
    empty: "La tua biblioteca è vuota: conserva qui ciò che è solo per te.",
    delete: "Elimina",
  },
  artiste: {
    directory: "Artisti",
    follow: "Segui",
    unfollow: "Non seguire più",
    portfolio: "Portfolio",
    posts: "Post",
    followers: (count) => `${count} follower`,
    following: (count) => `${count} seguiti`,
    notFound: "Profilo non trovato.",
    verified: "Account verificato",
  },
  shops: {
    title: "Negozi di materiale artistico",
    addShop: "Aggiungi un negozio",
    nom: "Nome",
    adresse: "Indirizzo",
    description: "Descrizione",
    lien: "Link",
    invalidLink: "Questo link non è un indirizzo web valido (per esempio: https://negozio.it).",
    add: "Aggiungi",
    empty: "Ancora nessun negozio.",
    delete: "Elimina",
    tabList: "Elenco",
    tabMap: "Mappa",
    disciplineLabel: "Disciplina",
    submitPending: "Grazie! Il tuo negozio comparirà quando un moderatore lo avrà approvato.",
    loginToPropose: "per proporre un negozio.",
    searchPlaceholder: "Cerca un negozio…",
    allCategories: "Tutte le categorie",
  },
  calendar: {
    tab: "Calendario",
    today: "Oggi",
  },
  safety: {
    block: "Blocca",
    blockConfirm: "Bloccare questa persona? Non vedrai più il suo profilo né i suoi contenuti, e non potrà più contattarti.",
    blocked: "Bloccato",
    unblock: "Sblocca",
    report: "Segnala",
    reportTitle: "Segnala",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Comportamento inappropriato",
    reportReasonImpersonation: "Furto d'identità",
    reportReasonOther: "Altro",
    reportDescriptionPlaceholder: "Dettagli (facoltativi)",
    reportSubmit: "Invia la segnalazione",
    reportSent: "Segnalazione inviata, grazie.",
    cancel: "Annulla",
    blockedUsersTitle: "Utenti bloccati",
    noBlockedUsers: "Nessuno bloccato: buon segno.",
  },
  account: {
    exportData: "Scarica i miei dati",
    exportHint: "Profilo, post, eventi proposti e salvati, in JSON.",
    exportButton: "Scarica",
    deleteAccount: "Elimina il mio account",
    deleteWarning: "È definitivo: i tuoi dati (profilo, post, portfolio, biblioteca privata, messaggi) verranno cancellati per sempre. Vuoi continuare?",
    deleteConfirmLabel: (word) => `Scrivi ${word} per confermare`,
    deleteConfirmWord: "ELIMINA",
    deleteButton: "Elimina definitivamente",
    deleteError: "Non ha funzionato: riprova o scrivici.",
  },
  onboarding: {
    stepLabel: (step, total) => `Passo ${step} di ${total}`,
    back: "Indietro",
    next: "Continua",
    skip: "Salta",
    finish: "Andiamo",
    saveError: "Qualcosa è andato storto, riprova.",
    step1Title: "Qual è la tua città principale?",
    step1Hint: "Ti mostreremo prima gli eventi di questa città.",
    step2Title: "Quali discipline pratichi?",
    step2Hint: "Scegline almeno una.",
    step3Title: "Che tipo di profilo hai?",
    step4Title: "Cosa cerchi?",
    step4Hint: "Facoltativo: serve a suggerirti contatti pertinenti.",
    step5Title: "Tutto pronto!",
    step5Intro: "Ogni settimana riceverai un'email con i prossimi eventi della tua città, più o meno così:",
    step5ExampleEvents: [
      "Inaugurazione · lunedì 27 luglio, 20:00 — Lignes de fuite",
      "Laboratorio · mercoledì 29 luglio, 14:00 — Taille directe sur pierre",
      "Mostra · sabato 1 agosto, 11:00 — Résidences croisées",
    ],
  },
};

export const pt: Dictionary = {
  authEmail: {
    resetSubject: "Redefine a tua palavra-passe da Kamissa",
    resetTitle: "Redefine a tua palavra-passe",
    resetBody: "Pediste para redefinir a tua palavra-passe da Kamissa. Clica no botão abaixo para escolher uma nova. A ligação só funciona uma vez e expira ao fim de uma hora.",
    resetButton: "Escolher uma nova palavra-passe",
    resetIgnore: "Se não foste tu a pedir, ignora este email: a tua palavra-passe não vai mudar.",
    signupSubject: "Confirma a tua conta Kamissa",
    signupTitle: "Bem-vindo/a à Kamissa",
    signupBody: "Último passo: confirma o teu endereço de email para ativar a tua conta.",
    signupButton: "Confirmar o meu email",
    signupIgnore: "Se não criaste uma conta, ignora este email.",
    codeSubject: "O teu código Kamissa",
    codeBody: "Aqui está o teu código de verificação da Kamissa. Expira ao fim de uma hora.",
  },
  villeLabels: { Paris: "Paris", Athènes: "Atenas", Amsterdam: "Amesterdão" },
  eventTypeLabels: {
    vernissage: "Inauguração",
    expo: "Exposição",
    workshop: "Workshop",
    open_call: "Open call",
    residency: "Residência",
    annonce: "Anúncio",
  },
  announcementSubtypeLabels: {
    oeuvre: "Obra",
    materiel: "Material",
    atelier: "Ateliê",
  },
  profileTypeLabels: {
    artiste_pro: "Artista profissional",
    amateur: "Artista amador/a",
    galerie: "Galeria",
    institution: "Instituição",
    curateur: "Curador/a",
  },
  matchingTagLabels: {
    atelier_partage: "Ateliê partilhado",
    collaborations: "Colaborações",
    mentorat: "Mentoria",
  },
  disciplineLabels: {
    Peinture: "Pintura",
    Sculpture: "Escultura",
    Performance: "Performance",
    Multidisciplinaire: "Multidisciplinar",
    Poterie: "Cerâmica",
    Broderie: "Bordado",
    Costumes: "Figurinos",
  },
  coutLabels: {
    gratuit: "Grátis",
    payant: "Pago",
  },
  nav: {
    evenements: "Eventos",
    matching: "Matching",
    communaute: "Comunidade",
    profil: "Perfil",
    moderation: "Moderação",
    connexion: "Entrar",
    deconnexion: "Sair",
  },
  common: {
    loading: "A carregar…",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    profileNotFound: "Perfil não encontrado.",
    imageUnsupported: "Não foi possível ler esta foto (RAW/DNG ou formato não suportado). Escolhe uma foto JPEG ou PNG, ou desativa o ProRAW na câmara do teu iPhone.",
    imageTooLarge: "Esta foto é demasiado pesada, mesmo reduzida. Escolhe uma imagem mais leve.",
    videoUnsupported: "Este formato de vídeo não é suportado. Usa um vídeo MP4 ou MOV.",
    videoTooLarge: "Este vídeo tem mais de 30 MB (cerca de 30 segundos filmados com o telemóvel em 1080p, 45 segundos em 720p). Encurta-o ou filma em 720p ou 1080p em vez de 4K.",
    public: "Público",
    prive: "Privado",
    loadMore: "Carregar mais",
    share: "Partilhar",
    allCities: "Todas as cidades",
  },
  shareMenu: {
    label: "Partilhar via",
    copyLink: "Copiar ligação",
    email: "Email",
    more: "Outras apps…",
  },
  toast: {
    linkCopied: "Ligação copiada ✓",
    eventAdded: "Evento adicionado ✓",
    shopAdded: "Loja adicionada ✓",
  },
  profileBanner: {
    message: "Completa o teu perfil para ficares visível na Comunidade.",
    cta: "Completar",
  },
  notifications: {
    title: "Notificações",
    empty: "Ainda não há notificações.",
    markAllRead: "Marcar tudo como lido",
    typeFollower: (nom) => `${nom} começou a seguir-te.`,
    typeMatch: (nom) => `${nom} propõe-te uma troca.`,
    typeComment: (nom) => `${nom} comentou a tua publicação.`,
    prefsTitle: "Notificações",
    prefsFollowers: "Novos seguidores",
    prefsMatching: "Sugestões de matching",
    prefsComments: "Comentários nas minhas publicações",
  },
  modal: {
    addEventTitle: "Adicionar um evento",
    addShopTitle: "Adicionar uma loja",
    close: "Fechar",
  },
  evenements: {
    tabTous: "Todos",
    tabMes: "Os meus eventos",
    tabCarte: "Mapa",
    proposer: "Propor um evento",
    searchPlaceholder: "Procurar um evento…",
    filtersButton: "Filtros",
    tousTypes: "Todos os tipos",
    toutesDisciplines: "Todas as disciplinas",
    tousCouts: "Todos",
    loadError: (message) => `Problema ao carregar os eventos (${message}): tenta outra vez daqui a pouco.`,
    noResults: "Nada corresponde a estes filtros: experimenta retirar um ou dois.",
    loginToSee: "para veres os teus eventos.",
    loginLink: "Entra",
    jeViens: "Vou",
    sauvegardes: "Guardados",
    noneYet: "Ainda não há nada aqui: volta em breve, ou sê o primeiro a adicionar algo.",
    mesSoumissions: "As minhas propostas",
    noSubmissions: "Ainda não propuseste nada.",
    statutEnAttente: "Em revisão",
    statutPublie: "Publicado",
    editLink: "Editar",
    withdrawLink: "Retirar",
    withdrawConfirm: "Retirar este evento? Não é possível anular.",
    greeting: (hour, nom) =>
      hour < 12 ? `Bom dia, ${nom} 👋` : hour < 20 ? `Boa tarde, ${nom} 👋` : `Boa noite, ${nom} 👋`,
    highlightThisWeek: (count, ville) => `${count} evento${count > 1 ? "s" : ""} esta semana em ${ville}`,
    highlightGoing: (titre, date) => `Próximo evento: ${titre} · ${date}`,
    highlightMatch: "Nova sugestão de matching:",
    tagline: "Arte em todo o lado, a toda a hora.",
    until: (date) => `Até ${date}`,
    greetingShort: (hour, nom) => (hour < 12 ? `Bom dia, ${nom}` : hour < 20 ? `Boa tarde, ${nom}` : `Boa noite, ${nom}`),
    thisWeekLabel: (count, ville) => `evento${count > 1 ? "s" : ""} esta semana em ${ville}`,
  },
  saveButtons: {
    sauvegarder: "Guardar",
    sauvegarde: "Guardado ✓",
    jeViens: "Vou",
    jeViensActif: "Vou ✓",
    loginToSave: "Entra para guardar",
  },
  eventDetail: {
    back: "Voltar aos eventos",
    loadError: (message) => `Problema ao carregar este evento (${message}): tentar outra vez?`,
    annonceDisclaimer:
      "Anúncio entre particulares: a transação faz-se diretamente com a pessoa, fora da app.",
    addToGoogleCalendar: "Google Calendar",
    addToAppleCalendar: "Apple / Outlook (.ics)",
    goingFollows: (names, count) => `${names}: ${count > 1 ? "pessoas que segues vão" : "uma pessoa que segues vai"}.`,
  },
  auth: {
    seConnecter: "Entrar",
    sInscrire: "Registar",
    email: "Email",
    motDePasse: "Palavra-passe",
    nom: "Nome",
    motDePasseOublie: "Esqueceste a palavra-passe?",
    resetInstructions: "Escreve o teu email e enviamos-te uma ligação para escolheres uma nova palavra-passe.",
    envoyerLeLien: "Enviar a ligação",
    resetEmailSent: "Se existir uma conta com este endereço, acabámos de enviar uma ligação para a redefinir.",
    accountCreated: "Conta criada! Consulta a tua caixa de correio para confirmar o endereço antes de entrar.",
    accountExists: "Já existe uma conta com este email. Entra, ou clica em «Esqueceste a palavra-passe?» se não te lembras dela.",
    linkInvalid: "Esta ligação expirou ou já foi usada. Pede um novo email: clica em «Esqueceste a palavra-passe?» ou volta a registar-te.",
    resendConfirmation: "Não recebeste o email?",
    resendConfirmationSent: "Email de confirmação reenviado: consulta a tua caixa de correio.",
    acceptTermsPrefix: "Aceito os ",
    acceptTermsCgu: "termos de utilização",
    acceptTermsAnd: " e a ",
    acceptTermsPrivacy: "política de privacidade",
  },
  resetPassword: {
    title: "Nova palavra-passe",
    nouveauMotDePasse: "Nova palavra-passe",
    confirmerMotDePasse: "Confirmar a palavra-passe",
    submit: "Guardar a palavra-passe",
    mismatch: "As palavras-passe não coincidem: tenta outra vez.",
  },
  profil: {
    title: "O meu perfil",
    nom: "Nome",
    ville: "Cidade",
    typeProfil: "Tipo de perfil",
    disciplines: "Disciplinas",
    bio: "Bio",
    jeCherche: "Procuro",
    emailContact: "Email de contacto",
    emailContactHint: "(opcional, visível para outros artistas)",
    emailContactPlaceholder: "Deixa em branco se não quiseres ser contactado/a",
    saved: "Guardado. O teu perfil está atualizado.",
    save: "Guardar",
    postsLabel: "Publicações",
    followersLabel: "Seguidores",
    followingLabel: "A seguir",
    postsSubtitle: "O que vais partilhando",
    portfolioSubtitle: "As tuas obras escolhidas, uma montra profissional",
    settingsTitle: "Definições do perfil",
    settingsLink: "Definições",
    accountSectionTitle: "Conta",
    contactSectionTitle: "Contacto",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    twitterLabel: "Twitter / X",
    socialPlaceholder: "nome de utilizador, sem @",
    languageLabel: "Idioma",
    weeklyEmailTitle: "O teu email semanal",
    weeklyEmailToggle: "Receber o email semanal",
    legalLinksTitle: "Informações legais",
    mentionsLegales: "Aviso legal (Mentions légales)",
    confidentialite: "Política de privacidade",
    cgu: "Termos de utilização",
  },
  submission: {
    title: "Propor um evento",
    subtitle: "A tua proposta será revista antes de aparecer na agenda.",
    titre: "Título",
    description: "Descrição",
    lieu: "Local",
    heureLocale: (ville, tz) => `Hora local de ${ville} (${tz}).`,
    dateFinLabel: "Data de fim (opcional)",
    dateFinHint: "A exposição fica visível até esta data.",
    annonceDisclaimer:
      "A transação (pagamento, troca) faz-se diretamente entre vocês, fora da app: não intervimos.",
    submitted: "Enviado! Vamos dar uma vista de olhos antes de publicar.",
    submittedTrusted: "Publicado de imediato: graças às tuas propostas anteriores, és um colaborador de confiança.",
    submit: "Enviar",
    repeatWeekly: "Repetir todas as semanas",
    repeatCountLabel: "Número de datas (incluindo esta)",
    repeatHint: "Cada data é revista separadamente.",
    coutLabel: "Preço",
    coutPlaceholder: "— Escolher —",
    coutDetailPlaceholder: "Detalhe (opcional), p. ex. 50 € de inscrição",
  },
  map: {
    noCoordinates: (count, kind) => {
      const nom = kind === "shops" ? (count > 1 ? "lojas" : "loja") : count > 1 ? "eventos" : "evento";
      return count > 1
        ? `${count} ${nom} sem localização precisa: encontras na lista.`
        : `${count} ${nom} sem localização precisa: encontras na lista.`;
    },
  },
  matching: {
    title: "Sugestões de matching",
    subtitle: "Mesma cidade, uma disciplina em comum e uma etiqueta «procuro» em comum.",
    needTag: "Adiciona pelo menos uma etiqueta «procuro» ao teu perfil para veres sugestões.",
    noResults: "Ainda não há ninguém para sugerir: volta em breve.",
    contact: "Contacto",
    noContact: "Sem dados de contacto",
    propose: "Propor uma troca",
    proposed: "Troca proposta",
  },
  communaute: {
    title: (ville) => `Comunidade de ${ville}`,
    noMessages: "Ainda não há mensagens: começa a conversa.",
    placeholder: "Escreve uma mensagem…",
    send: "Enviar",
    anonyme: "Anónimo",
    groupNotFound: "Nenhum grupo encontrado para esta cidade.",
    reply: "Responder",
    replyingTo: (nom) => `Resposta a ${nom}`,
    repliesToggle: (count) => (count > 1 ? `${count} respostas` : `${count} resposta`),
  },
  freeDays: {
    title: "Entrada gratuita esta semana",
    fromHour: (hour) => `a partir das ${hour}:00`,
    reservationRequired: "reserva obrigatória",
    reservationRecommended: "reserva recomendada",
    emailSubject: (ville) => `Entrada gratuita em ${ville} esta semana — Kamissa`,
  },
  weeklyEmail: {
    subject: (count, ville) => `${count} evento${count > 1 ? "s" : ""} em ${ville} esta semana — Kamissa`,
    greeting: (nom) => `Olá ${nom},`,
    intro: (ville) => `Estes são os eventos em ${ville} para os próximos 7 dias:`,
    sectionOpening: "Inaugurações da semana",
    sectionOnView: "Ainda em exibição",
    sectionLastChance: "Última oportunidade",
    communityLine: (matches, messages, ville) => {
      const parts: string[] = [];
      if (matches > 0) {
        parts.push(`${matches} ${matches > 1 ? "novas pessoas correspondem" : "nova pessoa corresponde"} ao que procuras`);
      }
      if (messages > 0) {
        parts.push(`${messages} nova${messages > 1 ? "s mensagens" : " mensagem"} no grupo de ${ville}`);
      }
      return parts.join(", e ");
    },
  },
  moderation: {
    title: "Moderação",
    empty: "Nenhum evento pendente.",
    publish: "Publicar",
    reject: "Recusar",
    rejectConfirm: "Recusar e eliminar este evento? Não é possível anular.",
    submittedBy: (nom) => `Proposto por ${nom}`,
    loadError: (message) => `Problema ao carregar as propostas (${message}).`,
    edit: "Editar",
    saved: "Alterações guardadas.",
    editingAsModerator: "Estás a editar este evento como moderador/a: o estado dele não muda.",
    source: "Fonte",
    reports: {
      title: "Denúncias",
      empty: "Nenhuma denúncia.",
      reported: "Perfil denunciado",
      by: (nom) => `por ${nom}`,
      resolve: "Marcar como tratada",
    },
    shops: {
      title: "Lojas pendentes",
      empty: "Nenhuma loja à espera de revisão.",
      rejectConfirm: "Recusar e eliminar esta loja? Não é possível anular.",
    },
    moderators: {
      title: "Moderadores",
      intro: "Um moderador aprova eventos e lojas, lê as denúncias e pode nomear outros moderadores.",
      you: "(tu)",
      searchPlaceholder: "Procurar um membro pelo nome",
      noResult: "Nenhum membro encontrado.",
      promote: "Nomear moderador/a",
      demote: "Retirar",
      already: "Já é moderador/a",
      promoteConfirm: (nom: string) => `Nomear ${nom} moderador/a? Vai poder publicar, recusar e nomear outros moderadores.`,
      demoteConfirm: (nom: string) => `Retirar a ${nom} o papel de moderador/a?`,
    },
  },
  portfolio: {
    title: "O meu portefólio",
    addTitle: "Adicionar uma obra",
    addPiece: "Adicionar uma obra",
    titre: "Título",
    technique: "Técnica",
    annee: "Ano",
    image: "Imagem",
    add: "Adicionar",
    empty: "O teu portefólio está vazio: adiciona a tua primeira obra.",
    delete: "Eliminar",
    private: "Portefólio privado",
    pdfTitle: "Portefólio completo (PDF)",
    pdfHint: "Já tens um portefólio paginado? Anexa-o em PDF (máx. 20 MB). Segue a definição público / privado do teu portefólio.",
    pdfUpload: "Carregar um PDF",
    pdfReplace: "Substituir",
    pdfRemove: "Remover",
    pdfView: "Ver o portefólio (PDF)",
    pdfInvalid: "Este ficheiro não é um PDF.",
    pdfTooLarge: "Este PDF tem mais de 20 MB. Exporta-o em qualidade «ecrã» ou «web» para o tornar mais leve.",
  },
  posts: {
    title: "As minhas publicações",
    legende: "Legenda",
    media: "Foto ou vídeo",
    mediaHint: "Vídeo: MP4 ou MOV, máx. 30 MB (cerca de 30 a 45 segundos).",
    videoUploading: "A carregar o teu vídeo: mantém esta página aberta.",
    publish: "Publicar",
    empty: "Ainda não há nada para ver: publica a tua primeira foto.",
    comments: "Comentários",
    addComment: "Escreve um comentário…",
    send: "Enviar",
    delete: "Eliminar",
    private: "Publicações privadas",
  },
  library: {
    title: "Biblioteca privada",
    subtitle: "O teu espaço pessoal, nunca partilhado.",
    titre: "Título",
    contenu: "Conteúdo",
    image: "Imagem",
    add: "Adicionar",
    empty: "A tua biblioteca está vazia: guarda aqui o que é só para ti.",
    delete: "Eliminar",
  },
  artiste: {
    directory: "Artistas",
    follow: "Seguir",
    unfollow: "Deixar de seguir",
    portfolio: "Portefólio",
    posts: "Publicações",
    followers: (count) => `${count} seguidor${count > 1 ? "es" : ""}`,
    following: (count) => `${count} a seguir`,
    notFound: "Perfil não encontrado.",
    verified: "Conta verificada",
  },
  shops: {
    title: "Lojas de material artístico",
    addShop: "Adicionar uma loja",
    nom: "Nome",
    adresse: "Morada",
    description: "Descrição",
    lien: "Ligação",
    invalidLink: "Esta ligação não é um endereço web válido (por exemplo: https://loja.pt).",
    add: "Adicionar",
    empty: "Ainda não há lojas.",
    delete: "Eliminar",
    tabList: "Lista",
    tabMap: "Mapa",
    disciplineLabel: "Disciplina",
    submitPending: "Obrigado! A tua loja vai aparecer quando um moderador a aprovar.",
    loginToPropose: "para propor uma loja.",
    searchPlaceholder: "Procurar uma loja…",
    allCategories: "Todas as categorias",
  },
  calendar: {
    tab: "Calendário",
    today: "Hoje",
  },
  safety: {
    block: "Bloquear",
    blockConfirm: "Bloquear esta pessoa? Deixas de ver o perfil e os conteúdos dela, e ela deixa de te poder contactar.",
    blocked: "Bloqueado",
    unblock: "Desbloquear",
    report: "Denunciar",
    reportTitle: "Denunciar",
    reportReasonSpam: "Spam",
    reportReasonBehavior: "Comportamento inadequado",
    reportReasonImpersonation: "Usurpação de identidade",
    reportReasonOther: "Outro",
    reportDescriptionPlaceholder: "Detalhes (opcional)",
    reportSubmit: "Enviar a denúncia",
    reportSent: "Denúncia enviada, obrigado.",
    cancel: "Cancelar",
    blockedUsersTitle: "Utilizadores bloqueados",
    noBlockedUsers: "Ninguém bloqueado: bom sinal.",
  },
  account: {
    exportData: "Descarregar os meus dados",
    exportHint: "Perfil, publicações, eventos propostos e guardados, em JSON.",
    exportButton: "Descarregar",
    deleteAccount: "Eliminar a minha conta",
    deleteWarning: "É definitivo: os teus dados (perfil, publicações, portefólio, biblioteca privada, mensagens) serão apagados para sempre. Queres continuar?",
    deleteConfirmLabel: (word) => `Escreve ${word} para confirmar`,
    deleteConfirmWord: "ELIMINAR",
    deleteButton: "Eliminar definitivamente",
    deleteError: "Não funcionou: tenta outra vez ou escreve-nos.",
  },
  onboarding: {
    stepLabel: (step, total) => `Passo ${step} de ${total}`,
    back: "Voltar",
    next: "Continuar",
    skip: "Saltar",
    finish: "Vamos lá",
    saveError: "Algo correu mal, tenta outra vez.",
    step1Title: "Qual é a tua cidade principal?",
    step1Hint: "Vamos mostrar-te primeiro os eventos desta cidade.",
    step2Title: "Que disciplinas praticas?",
    step2Hint: "Escolhe pelo menos uma.",
    step3Title: "Que tipo de perfil tens?",
    step4Title: "O que procuras?",
    step4Hint: "Opcional: serve para te sugerir contactos relevantes.",
    step5Title: "Está tudo pronto!",
    step5Intro: "Todas as semanas vais receber um email com os próximos eventos da tua cidade, mais ou menos assim:",
    step5ExampleEvents: [
      "Inauguração · segunda-feira, 27 de julho, 20:00 — Lignes de fuite",
      "Workshop · quarta-feira, 29 de julho, 14:00 — Taille directe sur pierre",
      "Exposição · sábado, 1 de agosto, 11:00 — Résidences croisées",
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en, el, nl, es, de, it, pt };
