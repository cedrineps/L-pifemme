import devantureImg from '@/src/assets/images/epifemme_devanture_1794564342905.jpg';
import diagnosticImg from '@/src/assets/images/epifemme_diagnostic_1794564343012.jpg';
import accueilImg from '@/src/assets/images/epifemme_accueil_1794564343469.jpg';
import soinImg from '@/src/assets/images/epifemme_soin_1794564343946.jpg';

export interface NavItem {
  label: string;
  ancre: string;
}

export interface ParcoursStep {
  id: 'adolescence' | 'cycle' | 'trente-ans' | 'grossesse' | 'menopause';
  numero: string;
  label: string;
  titre: string;
  peau: string;
  nous: string;
  note: string;
}

export interface DiagnosticStep {
  numero: string;
  titre: string;
  texte: string;
}

export interface SoinItem {
  id: string;
  titre: string;
  texte: string;
}

export interface PhotoAsset {
  src: string;
  alt: string;
  legende: string;
}

export const SITE_DATA = {
  site: {
    nom: "L'épifemme",
    signature: 'Institut de soin pour toute la vie de la femme',
    adresse: {
      rue: '14 cours du Danube',
      codePostal: '77700',
      ville: 'Serris',
    },
    contact: {
      telephone: '01 35 32 55 66',
      telephoneHref: 'tel:+33135325566',
      email: 'accueil@epifemme.com',
      horaires: 'Lundi au vendredi, de 9h à 19h',
    },
  },
  nav: [
    {label: 'Votre parcours', ancre: 'parcours'},
    {label: 'Diagnostic gratuit', ancre: 'diagnostic'},
    {label: "L'institut", ancre: 'institut'},
    {label: 'Les soins', ancre: 'soins'},
    {label: 'Nous trouver', ancre: 'venir'},
  ] as NavItem[],
  navCta: {
    label: 'Prendre rendez-vous',
    ancre: 'venir',
  },
  hero: {
    titre: 'Votre peau change. Nous avançons avec elle.',
    texte:
      "L'épifemme accompagne la peau des femmes de l'adolescence à la ménopause, en tenant compte de chaque moment de vie : cycle, acné adulte, grossesse, changements hormonaux.",
    ctaPrincipal: {
      label: 'Réserver mon diagnostic gratuit',
      ancre: 'venir',
    },
    ctaSecondaire: {
      label: 'Voir le parcours',
      ancre: 'parcours',
    },
    pointsForts: [
      {
        titre: 'Diagnostic et suivis gratuits',
        detail: 'Analyse initiale et bilans réguliers offerts sans condition.',
      },
      {
        titre: 'Fréquence adaptée à vos besoins',
        detail: 'Un rythme souple selon l’évolution naturelle de votre peau.',
      },
      {
        titre: 'Pour chaque âge de la peau',
        detail: 'De l’adolescence à la ménopause, grossesse comprise.',
      },
    ],
  },
  parcours: {
    titre: 'Une peau, cinq moments de vie',
    intro:
      "Une même peau n'a pas les mêmes besoins à 15 ans, à 32 ans, enceinte ou après la ménopause. Choisissez le moment qui vous ressemble.",
    etapes: [
      {
        id: 'adolescence',
        numero: '01',
        label: 'Adolescence',
        titre: "Comprendre sa peau sans l'agresser",
        peau: 'Les hormones s’installent et la peau devient souvent plus brillante, avec des imperfections par endroits.',
        nous: 'Nous identifions le type de peau, expliquons ce qui se passe et construisons une routine courte, douce et facile à tenir.',
        note: 'Pas de pression, pas de promesse miracle : on apprend à bien traiter sa peau.',
      },
      {
        id: 'cycle',
        numero: '02',
        label: 'Cycle menstruel',
        titre: "Une peau qui varie d'une semaine à l'autre",
        peau: 'Selon la période du cycle, la peau peut être plus grasse, plus sensible, plus terne ou plus sèche.',
        nous: 'Nous repérons vos variations avec vous et adaptons la routine et les soins aux différentes phases.',
        note: 'Vos observations comptent : c’est vous qui connaissez votre cycle.',
      },
      {
        id: 'trente-ans',
        numero: '03',
        label: 'Acné des 30 ans',
        titre: "Des boutons à l'âge adulte, ce n'est pas une fatalité",
        peau: 'L’acné adulte surprend, surtout quand la peau est à la fois marquée et déshydratée.',
        nous: 'Nous cherchons ce qui entretient les imperfections, apaisons la peau et choisissons des soins qui nettoient sans dessécher.',
        note: 'En cas d’acné sévère ou de doute, nous vous orientons vers un dermatologue.',
      },
      {
        id: 'grossesse',
        numero: '04',
        label: 'Grossesse',
        titre: 'Des soins choisis pour vous et pour bébé',
        peau: 'La peau peut changer : plus sensible, plus sèche, parfois marquée par des taches.',
        nous: 'Nous écartons les soins et produits déconseillés pendant la grossesse et privilégions le confort et l’hydratation.',
        note: 'Toujours en cohérence avec les conseils de votre médecin ou de votre sage-femme.',
      },
      {
        id: 'menopause',
        numero: '05',
        label: 'Ménopause',
        titre: 'Redonner du confort à une peau qui se transforme',
        peau: 'La peau devient souvent plus sèche, moins souple, parfois plus réactive.',
        nous: 'Nous misons sur la nutrition, le confort et des gestes adaptés pour que la peau reste agréable au quotidien.',
        note: 'Un moment de vie à accompagner avec douceur, pas à corriger.',
      },
    ] as ParcoursStep[],
  },
  diagnostic: {
    titre: 'Le diagnostic est offert. Les suivis aussi.',
    texte:
      "Parce qu'une bonne routine commence par bien connaître sa peau, nous ne faisons jamais payer l'analyse. Vous revenez aussi souvent que nécessaire, à votre rythme.",
    etapes: [
      {
        numero: '01',
        titre: 'Premier diagnostic',
        texte:
          'Nous analysons votre type de peau, écoutons votre moment de vie et faisons le point sur votre routine actuelle.',
      },
      {
        numero: '02',
        titre: 'Suivis réguliers',
        texte: 'Nous regardons comment votre peau évolue et ajustons nos conseils.',
      },
      {
        numero: '03',
        titre: 'Un rythme à votre mesure',
        texte:
          'La fréquence des rendez-vous dépend de vos besoins : plus rapprochés quand la peau change vite, plus espacés quand elle est stable.',
      },
    ] as DiagnosticStep[],
    gratuit: {
      titre: 'Offert',
      items: ['Diagnostic initial', 'Diagnostics de suivi', 'Conseils personnalisés'],
    },
    payant: {
      titre: 'À votre choix',
      items: ['Les soins en cabine', 'Les produits à ramener chez soi'],
    },
  },
  institut: {
    titre: 'Un accueil qui prend le temps',
    texte:
      'Dès la porte, on vous reçoit avec le sourire, on vous explique, on vous écoute. Vous êtes attendue, jamais pressée.',
    points: [
      'Un accueil professionnel, chaleureux et attentif',
      'Des plantes, des matières naturelles, une lumière douce',
      'Des produits présentés simplement, sans obligation d’achat',
    ],
  },
  soins: {
    titre: "Une cabine douce, loin de l'ambiance médicale",
    texte:
      'Lumière chaude, lignes épurées, linge moelleux. Le soin est un vrai moment pour vous, pensé comme un cocon.',
    liste: [
      {
        id: 'soin-personnalise',
        titre: 'Soin visage personnalisé',
        texte: 'Choisi selon votre type de peau et votre moment de vie.',
      },
      {
        id: 'soin-imperfections',
        titre: 'Soin peau à imperfections',
        texte: 'Pour assainir et apaiser, de l’adolescence à l’âge adulte.',
      },
      {
        id: 'soin-grossesse',
        titre: 'Soin grossesse',
        texte: 'Un soin hydratant et réconfortant, adapté à cette période.',
      },
      {
        id: 'soin-mature',
        titre: 'Soin confort peau mature',
        texte: 'Nutrition et douceur pour les peaux qui se transforment.',
      },
    ] as SoinItem[],
    tarifsInfo:
      'Les prestations et tarifs détaillés sont précisés lors de votre diagnostic gratuit ou à l’accueil de l’institut.',
  },
  faq: {
    titre: 'Questions fréquentes',
    intro:
      'Des réponses claires sur les peaux sensibles, le choix des produits et le moment où adapter votre routine.',
    items: [
      {
        id: 'allergies',
        numero: '01',
        question: 'Je suis allergique à beaucoup de produits, quelles alternatives ?',
        reponse:
          'Lors du diagnostic gratuit, nous passons en revue vos réactions passées et la composition de votre routine actuelle afin d’écarter les ingrédients ou parfums susceptibles d’irriter votre peau. Nous privilégions des formules courtes, douces et ciblées sur l’essentiel, avec des gestes simples et respectueux de la barrière cutanée. En cas d’allergies sévères ou de réactions persistantes, nous vous orientons vers un dermatologue ou un médecin.',
      },
      {
        id: 'plus-value',
        numero: '02',
        question:
          'Quelle plus value de votre produit comparé aux autres du commerce ?',
        reponse:
          'La différence réside dans l’accompagnement autant que dans la formule : dans le commerce, on choisit souvent un soin isolé sans savoir s’il répond à l’état réel de sa peau ce jour-là. Chez L’épifemme, chaque produit est sélectionné à la suite d’un diagnostic gratuit tenant compte de votre type de peau et de votre moment de vie (cycle, grossesse, acné adulte, ménopause), puis réajusté gratuitement au fil des suivis, sans aucune obligation d’achat.',
      },
      {
        id: 'changement-produits',
        numero: '03',
        question: 'Quand savoir que mes produits ne me conviennent plus ?',
        reponse:
          'Des tiraillements après le nettoyage, des rougeurs inhabituelles, une peau qui brille plus vite ou au contraire reste inconfortable en fin de journée sont des signaux courants. Comme votre peau change avec les saisons, le cycle, le stress, une grossesse ou les variations hormonales, une routine efficace hier peut devenir inadaptée aujourd’hui. Dès que vous ressentez ce décalage, un diagnostic de suivi offert permet de faire le point et d’ajuster vos soins.',
      },
    ],
  },
  venir: {
    titre: 'Nous trouver',
    texte: "L'épifemme vous accueille à Serris, cours du Danube.",
    carte: {
      label: 'Voir sur la carte',
      url: 'https://www.google.com/maps/search/?api=1&query=14+cours+du+Danube+77700+Serris',
    },
    rdvTitre: 'Réserver votre diagnostic gratuit',
    rdvTexte:
      'Le premier rendez-vous est offert. Appelez-nous ou écrivez-nous, nous trouvons ensemble le créneau qui vous convient.',
  },
  footer: {
    mentions: "L'épifemme, institut de soin. Nos soins ne remplacent pas un avis médical.",
  },
  photos: {
    devanture: {
      src: devantureImg,
      alt: "Devanture de L'épifemme, grande vitrine aux tons chauds avec plantes",
      legende: 'La devanture · 14 cours du Danube, Serris',
    },
    diagnostic: {
      src: diagnosticImg,
      alt: "Salle de diagnostic de peau chez L'épifemme",
      legende: 'La salle de diagnostic',
    },
    accueil: {
      src: accueilImg,
      alt: "Accueil de L'épifemme avec comptoir arrondi et étagères de produits",
      legende: "L'accueil de l'institut",
    },
    soin: {
      src: soinImg,
      alt: "Cabine de soin chaleureuse et épurée chez L'épifemme",
      legende: 'La cabine de soin',
    },
  } as Record<'devanture' | 'diagnostic' | 'accueil' | 'soin', PhotoAsset>,
};
