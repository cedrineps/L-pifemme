import devantureImg from '@/src/assets/images/epifemme_devanture_fr_1795173481521.jpg';
import diagnosticImg from '@/src/assets/images/epifemme_diagnostic_1794564343012.jpg';
import accueilImg from '@/src/assets/images/epifemme_accueil_1794564343469.jpg';
import soinImg from '@/src/assets/images/epifemme_soin_1794564343946.jpg';
import huileEquilibreImg from '@/src/assets/images/epifemme_brand_huile_grasses_1794576999298.jpg';
import cremeToleranceImg from '@/src/assets/images/epifemme_brand_creme_atopique_1794576999189.jpg';
import huileNutriImg from '@/src/assets/images/epifemme_brand_huile_seches_1794576999334.jpg';
import cremeHydratanteImg from '@/src/assets/images/epifemme_brand_creme_mixtes_1794576999947.jpg';
import cremeMaturesImg from '@/src/assets/images/epifemme_brand_creme_matures_1794577167965.jpg';
import complementsEquilibreImg from '@/src/assets/images/epifemme_brand_complements_equilibre_1794577167442.jpg';
import complementsEclatImg from '@/src/assets/images/epifemme_brand_complements_eclat_clean_1794577184154.jpg';

export interface NavItem {
  label: string;
  ancre: string;
}

export interface ParcoursStep {
  id:
    | 'adolescence'
    | 'cycle'
    | 'trente-ans'
    | 'grossesse'
    | 'menopause'
    | 'post-menopause';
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
  prix: string;
  duree: string;
}

export interface ProduitItem {
  id: string;
  categorie: 'huile' | 'creme' | 'complement';
  categorieLabel: string;
  nom: string;
  typePeau: string;
  description: string;
  protocole: string;
  contenance: string;
  image: string;
  alt: string;
}

export interface PhotoAsset {
  src: string;
  alt: string;
  legende: string;
}

export interface AvisItem {
  id: string;
  numero: string;
  autrice: string;
  profil: string;
  date: string;
  note: number;
  titre: string;
  temoignage: string;
}

export interface HistoireQuestion {
  id: string;
  question: string;
  reponse: string;
}

export interface SocialItem {
  id: 'instagram' | 'facebook';
  nom: string;
  identifiant: string;
  url: string;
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
      email: 'accueil@lepifemme.com',
      horaires: 'Lundi au vendredi, de 9h à 19h',
    },
    reseaux: [
      {
        id: 'instagram',
        nom: 'Instagram',
        identifiant: '@lepifemme.serris',
        url: 'https://www.instagram.com/',
      },
      {
        id: 'facebook',
        nom: 'Facebook',
        identifiant: "L'épifemme Serris",
        url: 'https://www.facebook.com/',
      },
    ] as SocialItem[],
  },
  nav: [
    {label: 'Parcours', ancre: 'parcours'},
    {label: 'Diagnostic & soins', ancre: 'diagnostic'},
    {label: 'Produits', ancre: 'produits'},
    {label: 'Histoire', ancre: 'histoire'},
    {label: 'Newsletter', ancre: 'newsletter'},
  ] as NavItem[],
  navCta: {
    label: 'Prendre rendez-vous',
    ancre: 'venir',
  },
  hero: {
    titre: 'Votre peau change.\nNous avançons avec elle.',
    texte:
      "L'épifemme accompagne la peau des femmes de l'adolescence à la ménopause, en tenant compte de chaque moment de vie\u00A0: cycle, acné adulte, grossesse, changements hormonaux.",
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
    titre: 'Une peau,\nsix moments de vie',
    intro:
      "Une même peau n'a pas les mêmes besoins à 15 ans, à 32 ans, enceinte, à la ménopause ou plus tard. Choisissez le moment qui vous ressemble.",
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
      {
        id: 'post-menopause',
        numero: '06',
        label: 'Peaux matures',
        titre: 'Préserver la souplesse et l’éclat des peaux matures',
        peau: 'Après la ménopause, la peau devient plus fine, plus sèche et plus sensible aux variations du quotidien.',
        nous: 'Nous renforçons la barrière cutanée avec des soins nourrissants, des formules riches en lipides et des compléments adaptés à votre bilan.',
        note: 'Prendre soin de sa peau à chaque âge, avec justesse et confort.',
      },
    ] as ParcoursStep[],
  },
  diagnostic: {
    titre: 'Le diagnostic est offert.\nLes suivis aussi.',
    texte:
      "Parce qu'une bonne routine commence par bien connaître sa peau, nous ne faisons jamais payer l'analyse. Réalisé selon des protocoles travaillés sous supervision médicale, ce bilan vous permet de revenir aussi souvent que nécessaire, à votre rythme.",
    etapes: [
      {
        numero: '01',
        titre: 'Premier diagnostic',
        texte:
          'Nous analysons votre type de peau selon un protocole établi sous supervision médicale, écoutons votre moment de vie et faisons le point sur votre routine actuelle.',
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
      items: [
        'Diagnostic initial',
        'Diagnostics de suivi',
        'Protocoles sous supervision médicale',
        'Conseils personnalisés',
      ],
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
    titre: 'Une cabine douce,\ndans un environnement apaisant',
    texte:
      'Lumière chaude, lignes épurées, linge moelleux. Le soin est un vrai moment pour vous, pensé comme un cocon.',
    liste: [
      {
        id: 'soin-personnalise',
        titre: 'Soin visage personnalisé',
        texte: 'Choisi selon votre type de peau et votre moment de vie.',
        prix: '39 €',
        duree: '45 min',
      },
      {
        id: 'soin-imperfections',
        titre: 'Soin peau à imperfections',
        texte: 'Pour assainir et apaiser, de l’adolescence à l’âge adulte.',
        prix: '35 €',
        duree: '45 min',
      },
      {
        id: 'soin-grossesse',
        titre: 'Soin grossesse',
        texte: 'Un soin hydratant et réconfortant, adapté à cette période.',
        prix: '42 €',
        duree: '50 min',
      },
      {
        id: 'soin-mature',
        titre: 'Soin confort peau mature',
        texte: 'Nutrition et douceur pour les peaux qui se transforment.',
        prix: '45 €',
        duree: '50 min',
      },
    ] as SoinItem[],
    tarifsInfo:
      'Tarifs accessibles et transparents, après votre diagnostic initial offert et sans aucune obligation.',
  },
  produits: {
    titre: 'Huiles, crèmes et compléments alimentaires L’épifemme',
    intro:
      'Élaborés avec des médecins pour chaque type de peau, nos huiles, crèmes et compléments sont délivrés uniquement après votre diagnostic gratuit.',
    consultationNote:
      'Délivrance uniquement après consultation préalable : huiles, crèmes et compléments alimentaires ne peuvent pas être achetés sans bilan. Ils sont choisis sur mesure selon les résultats de votre diagnostic de peau.',
    garanties: [
      {
        numero: '01',
        titre: 'Une formule par type de peau',
        texte:
          'Peaux sèches, peaux grasses, peaux à tendance atopique, peaux mixtes, déshydratées ou matures.',
      },
      {
        numero: '02',
        titre: 'Consultation préalable obligatoire',
        texte:
          'Aucun achat sans bilan : chaque produit et complément est choisi selon les résultats de votre consultation.',
      },
    ],
    engagementsEthiques: [
      {
        id: 'vegan',
        sceau: 'VEGAN',
        titre: 'Formules 100 % Vegan',
        texte:
          'Aucun ingrédient d’origine animale dans nos huiles, nos crèmes ni nos gélules végétales.',
      },
      {
        id: 'peta',
        sceau: 'PETA',
        titre: 'Certifié PETA · Sans essais sur les animaux',
        texte:
          'Engagement strict contre les tests sur les animaux, sur les ingrédients comme sur les produits finis.',
      },
    ],
    liste: [
      {
        id: 'huile-seches',
        categorie: 'huile',
        categorieLabel: 'Huile visage',
        nom: "Huile Nutri-Confort L'épifemme",
        typePeau: 'Peaux sèches (grossesse & ménopause)',
        description:
          'Une huile riche en acides gras botaniques, pensée pour nourrir durablement les peaux sèches en manque de souplesse et compatible pendant la grossesse.',
        protocole:
          'Protocole travaillé avec des médecins : prescrite et dosée uniquement après votre consultation selon votre niveau de sécheresse cutanée.',
        contenance: '100 ml · Flacon pompe verre ambré',
        image: huileNutriImg,
        alt: "Flacon pompe ambré L'épifemme d'huile nourrissante pour peaux sèches",
      },
      {
        id: 'huile-grasses',
        categorie: 'huile',
        categorieLabel: 'Huile visage',
        nom: "Huile Botanique Équilibre L'épifemme",
        typePeau: 'Peaux grasses (et tendance acnéique)',
        description:
          'Une huile sèche non comédogène qui aide à réguler l’excès de sébum des peaux grasses sans décaper ni fragiliser la barrière cutanée.',
        protocole:
          'Protocole travaillé avec des médecins : 2 à 3 gouttes le soir, conseillées après vérification de votre type de peau en consultation.',
        contenance: '30 ml · Flacon pipette verre ambré',
        image: huileEquilibreImg,
        alt: "Flacon pipette ambré L'épifemme d'huile équilibrante pour peaux grasses",
      },
      {
        id: 'creme-atopique',
        categorie: 'creme',
        categorieLabel: 'Crème visage',
        nom: "Crème Barrière Haute Tolérance L'épifemme",
        typePeau: 'Peaux à tendance atopique (et allergiques)',
        description:
          'Une crème apaisante à formule courte, sans parfum ajouté, conçue pour protéger les peaux à tendance atopique, très réactives ou sujettes aux allergies.',
        protocole:
          'Protocole travaillé avec des médecins : recommandée uniquement après analyse de vos antécédents et sensibilités lors de la consultation.',
        contenance: '50 ml · Pot verre dépoli',
        image: cremeToleranceImg,
        alt: "Pot en verre dépoli L'épifemme de crème haute tolérance pour peaux à tendance atopique",
      },
      {
        id: 'creme-mixtes',
        categorie: 'creme',
        categorieLabel: 'Crème visage',
        nom: "Crème Hydratante Régulatrice L'épifemme",
        typePeau: 'Peaux mixtes et déshydratées',
        description:
          'Une crème légère et confortable qui maintient l’hydratation sans alourdir la zone T lorsque la peau évolue au fil du cycle ou des saisons.',
        protocole:
          'Protocole travaillé avec des médecins : ajustement des apports selon les résultats de votre consultation et des suivis.',
        contenance: '50 ml · Pot céramique',
        image: cremeHydratanteImg,
        alt: "Pot céramique L'épifemme de crème hydratante pour peaux mixtes et déshydratées",
      },
      {
        id: 'creme-matures',
        categorie: 'creme',
        categorieLabel: 'Crème visage',
        nom: "Crème Nutri-Apaisante Camomille L'épifemme",
        typePeau: 'Peaux sensibles et matures',
        description:
          'Une crème enveloppante aux extraits botaniques apaisants, formulée pour redonner souplesse et apaisement aux peaux matures ou fragilisées.',
        protocole:
          'Protocole travaillé avec des médecins : intégrée au soin du soir ou en cure de confort après évaluation de votre peau.',
        contenance: '30 ml · Pot verre ambré',
        image: cremeMaturesImg,
        alt: "Pot en verre ambré L'épifemme de crème apaisante à la camomille pour peaux sensibles et matures",
      },
      {
        id: 'complement-equilibre',
        categorie: 'complement',
        categorieLabel: 'Complément alimentaire',
        nom: "Compléments Peau & Équilibre L'épifemme",
        typePeau: 'Peaux grasses, cycle et imperfections',
        description:
          'Gélules 100 % végétales à base d’actifs botaniques et oligo-éléments sélectionnés avec des médecins pour accompagner l’équilibre cutané de l’intérieur.',
        protocole:
          'Protocole travaillé avec des médecins : cure conseillée uniquement après bilan préalable, en tenant compte de votre moment de vie et de vos éventuels traitements.',
        contenance: '60 gélules végétales · Flacon ambré',
        image: complementsEquilibreImg,
        alt: "Flacon en verre ambré L'épifemme de compléments alimentaires en gélules végétales",
      },
      {
        id: 'complement-confort',
        categorie: 'complement',
        categorieLabel: 'Complément alimentaire',
        nom: "Compléments Hydratation & Confort L'épifemme",
        typePeau: 'Peaux sèches, atopiques et ménopause',
        description:
          'Gélules végétales formulées sans ingrédient d’origine animale pour soutenir l’hydratation et le confort des peaux sèches ou sujettes aux tiraillements.',
        protocole:
          'Protocole travaillé avec des médecins : durée et posologie définies lors de votre consultation gratuite (hors contre-indications médicales).',
        contenance: '30 gélules végétales · Flacon dépoli',
        image: complementsEclatImg,
        alt: "Flacon dépoli L'épifemme de 30 gélules végétales pour le confort et l'hydratation de la peau",
      },
    ] as ProduitItem[],
  },
  doctolib: {
    titre: 'En partenariat avec Doctolib',
    texte:
      'Parce que nos produits et protocoles sont travaillés avec des médecins, notre partenariat avec Doctolib facilite la prise de rendez-vous et votre orientation rapide vers un médecin ou un dermatologue dès que votre peau nécessite un avis médical.',
    ctaLabel: 'Prendre rendez-vous sur Doctolib',
    url: 'https://www.doctolib.fr/dermatologue/serris',
  },
  faq: {
    titre: 'Questions fréquentes',
    intro:
      'Des réponses claires sur les peaux sensibles, le choix des produits et le moment où adapter votre routine.',
    items: [
      {
        id: 'allergies',
        numero: '01',
        question:
          'Je suis allergique à beaucoup de produits, quelles alternatives\u00A0?',
        reponse:
          'Lors du diagnostic gratuit, nous passons en revue vos réactions passées et la composition de votre routine actuelle afin d’écarter les ingrédients ou parfums susceptibles d’irriter votre peau. Nous privilégions des formules courtes, douces et ciblées sur l’essentiel, avec des gestes simples et respectueux de la barrière cutanée. En cas d’allergies sévères ou de réactions persistantes, nous vous orientons vers un dermatologue ou un médecin.',
      },
      {
        id: 'plus-value',
        numero: '02',
        question:
          'Quelle plus value de votre produit comparé aux autres du commerce\u00A0?',
        reponse:
          'Aucun produit L’épifemme ne peut être acheté sans consultation préalable\u00A0: contrairement au commerce où l’on choisit un soin seul, nos huiles et crèmes (100 % vegan et sans tests sur les animaux) ont été créées avec des médecins et sont sélectionnées uniquement en fonction des résultats de votre diagnostic gratuit, puis réajustées lors des suivis.',
      },
      {
        id: 'changement-produits',
        numero: '03',
        question: 'Quand savoir que mes produits ne me conviennent plus\u00A0?',
        reponse:
          'Des tiraillements après le nettoyage, des rougeurs inhabituelles, une peau qui brille plus vite ou au contraire reste inconfortable en fin de journée sont des signaux courants. Comme votre peau change avec les saisons, le cycle, le stress, une grossesse ou les variations hormonales, une routine efficace hier peut devenir inadaptée aujourd’hui. Dès que vous ressentez ce décalage, un diagnostic de suivi offert permet de faire le point et d’ajuster vos soins.',
      },
      {
        id: 'supervision-medicale',
        numero: '04',
        question:
          'Vos produits et protocoles sont-ils élaborés et testés avec une équipe médicale\u00A0?',
        reponse:
          'Oui. L’ensemble de nos huiles, crèmes et compléments alimentaires, ainsi que tous nos protocoles en cabine et à domicile, sont créés sous la supervision d’une équipe médicale. Chaque formule et chaque protocole font l’objet de tests rigoureux de tolérance et de sécurité — strictement sans essais sur les animaux, conformément à nos engagements Vegan et PETA — et ne sont délivrés qu’à l’issue de votre consultation préalable.',
      },
    ],
  },
  avis: {
    titre: 'Avis de nos clientes',
    intro:
      'Trois retours d’expérience à des moments de vie différents, après un diagnostic gratuit et un accompagnement adapté à chaque peau.',
    liste: [
      {
        id: 'avis-camille',
        numero: '01',
        autrice: 'Camille D.',
        profil: '31 ans · Peau mixte, acné adulte · Serris',
        date: '14 février 2026',
        note: 4,
        titre: 'Un bilan honnête,\nsans vente forcée',
        temoignage:
          'À 31 ans, je ne comprenais plus l’apparition d’imperfections sur une peau pourtant déshydratée. Le diagnostic gratuit a duré quarante minutes avec une vraie écoute, sans chercher à me vendre quoi que ce soit sur le moment. Après trois séances douces et l’huile rééquilibrante choisie selon mon bilan, ma peau s’est nettement apaisée.',
      },
      {
        id: 'avis-ines',
        numero: '02',
        autrice: 'Inès B.',
        profil: '26 ans · Peau réactive à tendance atopique · Val d’Europe',
        date: '27 janvier 2026',
        note: 5,
        titre: 'Enfin des soins tolérés malgré mes allergies',
        temoignage:
          'Allergique à la plupart des cosmétiques du commerce, j’avais peur de faire une réaction. Le fait que les protocoles et les crèmes soient supervisés avec des médecins m’a rassurée. On a d’abord testé la tolérance lors de la consultation, puis j’ai démarré la crème haute tolérance avec des suivis gratuits réguliers. Zéro rougeur depuis.',
      },
      {
        id: 'avis-nathalie',
        numero: '03',
        autrice: 'Nathalie M.',
        profil: '52 ans · Ménopause, peau sèche · Bussy-Saint-Georges',
        date: '19 décembre 2025',
        note: 4,
        titre: 'Une peau sèche qui retrouve enfin du confort',
        temoignage:
          'Avec la ménopause, ma peau tirait en permanence et marquait la fatigue. J’ai apprécié la douceur de l’accueil à Serris et le fait d’ajuster le rythme selon mes besoins réels. L’association du soin nourrissant en cabine, de l’huile nutri-réparatrice et des compléments alimentaires m’a redonné souplesse et confort.',
      },
    ] as AvisItem[],
  },
  histoire: {
    surtitre: 'Notre histoire',
    titre: "Aider chaque femme à s'accepter,\nloin des injonctions",
    intro:
      "L'épifemme est née d'une volonté simple : aider la peau des femmes pour qu'elles s'acceptent loin des injonctions et des produits génériques, tout en s'offrant un moment de bien-être et de détente à bas prix.",
    piliers: [
      {
        titre: 'Loin des injonctions',
        texte:
          'Accompagner la peau réelle de chaque femme sans jamais imposer de standards irréalistes.',
      },
      {
        titre: 'Loin des produits génériques',
        texte:
          'Remplacer les formules standardisées par un diagnostic gratuit et des soins adaptés à chaque moment de vie.',
      },
      {
        titre: 'Bien-être et détente à bas prix',
        texte:
          'Rendre le soin en cabine, l’écoute et la sérénité accessibles à toutes sans dépasser son budget.',
      },
    ],
    fondatrice: {
      photo: '/assets/aistudio/Capture_d_e_cran_2025-05-13_a__12.08.22_14c662e0.png',
      alt: "Portrait de Cédrine Pigeon-Schneider, créatrice de L'épifemme",
      nom: 'Cédrine Pigeon-Schneider',
      role: 'La créatrice de la marque',
      institut: "Fondatrice de L'épifemme",
      citation:
        'Je voulais un lieu bienveillant où chaque femme s’offre un moment de détente pour sa peau, sans pression esthétique ni produits génériques.',
    },
    interviewTitre: 'Interview de Cédrine Pigeon-Schneider',
    interview: [
      {
        id: 'pourquoi-epifemme',
        question: 'Pourquoi avoir voulu créer L’épifemme\u00A0?',
        reponse:
          'J’ai voulu répondre aux injonctions permanentes qui font culpabiliser les femmes dès que leur peau change, marque ou réagit. L’épifemme aide chaque femme à comprendre sa peau et à s’accepter telle qu’elle est, de l’adolescence jusqu’après la ménopause, avec douceur et écoute.',
      },
      {
        id: 'loin-generiques',
        question: 'Pourquoi refuser les produits génériques du commerce\u00A0?',
        reponse:
          'Une peau n’a rien de générique : elle évolue avec le cycle, la grossesse, le stress ou les variations hormonales. Plutôt que de vendre des soins universels inefficaces ou trop agressifs, nous partons toujours d’un diagnostic gratuit et de protocoles ciblés élaborés avec des médecins.',
      },
      {
        id: 'detente-bas-prix',
        question: 'Comment concilier bien-être en cabine et bas prix\u00A0?',
        reponse:
          'S’offrir un vrai moment de bien-être et de détente ne doit pas rester un luxe. C’est pour cela que nos diagnostics et suivis sont gratuits, et que nous avons pensé nos soins et nos formules à bas prix pour que prendre soin de sa peau reste un plaisir accessible.',
      },
    ] as HistoireQuestion[],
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
  newsletter: {
    surtitre: 'Newsletter',
    titre: 'Recevoir nos conseils peau,\nau fil des saisons',
    texte:
      'Une fois par mois, recevez nos repères pour adapter votre routine aux changements de saison, au cycle ou aux évolutions de votre peau, sans publicité excessive.',
    points: [
      'Conseils pratiques et doux adaptés à chaque moment de vie',
      'Nouveautés de l’institut à Serris et temps forts bien-être',
      'Désinscription libre en un clic à tout moment',
    ],
    formTitre: 'S’inscrire par e-mail',
    formTexte:
      'Indiquez votre adresse e-mail pour recevoir la prochaine lettre de L’épifemme.',
    emailLabel: 'Votre adresse e-mail *',
    emailPlaceholder: 'nom@exemple.fr',
    ctaLabel: 'M’inscrire',
    rgpdNote:
      'Votre adresse e-mail est uniquement utilisée pour l’envoi de notre lettre mensuelle.',
  },
  footer: {
    mentions: "L'épifemme, institut de soin. Nos soins ne remplacent pas un avis médical.",
    exerciceScolaire:
      'Site réalisé dans le cadre d’un exercice scolaire : toutes les données, coordonnées, avis et prestations présentés sur ce site sont entièrement fictifs.',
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
