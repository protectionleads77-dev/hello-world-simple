// Local SEO data — city × offer combinations for landing pages.

export const CITIES: Record<string, { name: string; region: string; population: string; postal: string; cityContext: string; clinics: string; localTip: string }> = {
  paris: { name: "Paris", region: "Île-de-France", population: "2,1 M habitants", postal: "75000",
    cityContext: "Paris compte plus de 500 000 habitants de plus de 60 ans et bénéficie de la plus forte densité médicale de France, mais aussi des dépassements d'honoraires les plus élevés (secteur 2 majoritaire chez les spécialistes).",
    clinics: "AP-HP (Pitié-Salpêtrière, Cochin, Bichat), Hôpital Américain de Neuilly, Institut Mutualiste Montsouris, Clinique Hartmann, Groupe hospitalier Paris Saint-Joseph",
    localTip: "À Paris, privilégiez une formule avec remboursement à 300% des dépassements d'honoraires : c'est souvent le poste qui fait basculer un contrat de rentable à déficitaire." },
  lyon: { name: "Lyon", region: "Auvergne-Rhône-Alpes", population: "520 000 habitants", postal: "69000",
    cityContext: "Lyon et sa métropole regroupent 1,4 M d'habitants avec l'un des meilleurs plateaux hospitaliers de France (HCL). Les tarifs mutuelle y sont 8 à 12% inférieurs à Paris.",
    clinics: "Hospices Civils de Lyon (Édouard Herriot, Croix-Rousse, Lyon Sud), Hôpital Privé Jean Mermoz, Clinique du Tonkin, Médipôle Villeurbanne",
    localTip: "Beaucoup d'assurés lyonnais oublient d'inclure les cures thermales (Vichy, Charbonnières) : un poste à négocier si vous avez de l'arthrose ou de l'hypertension." },
  marseille: { name: "Marseille", region: "Provence-Alpes-Côte d'Azur", population: "870 000 habitants", postal: "13000",
    cityContext: "Avec près de 250 000 seniors, Marseille présente des besoins spécifiques en cardiologie et diabétologie. Les cotisations mutuelle y sont parmi les plus élevées de province en raison de la sinistralité PACA.",
    clinics: "AP-HM (La Timone, Hôpital Nord, Conception), Hôpital Européen, Hôpital Saint-Joseph, Clinique Bouchard, Clinique Juge",
    localTip: "En PACA, la prise en charge des transports sanitaires (VSL, ambulance) est un critère clé souvent sous-estimé : vérifiez la ligne 'transport' de votre contrat." },
  toulouse: { name: "Toulouse", region: "Occitanie", population: "500 000 habitants", postal: "31000",
    cityContext: "Toulouse est la 4e ville française avec une croissance senior de +2%/an. Le CHU Purpan-Rangueil est un pôle national en cardiologie et oncologie.",
    clinics: "CHU de Toulouse (Purpan, Rangueil), Clinique Pasteur, Clinique de l'Union, Clinique Saint-Jean-Languedoc, Hôpital Joseph-Ducuing",
    localTip: "La Clinique Pasteur (secteur 2) est très demandée : une mutuelle senior toulousaine doit couvrir au moins 200% BR sur l'hospitalisation." },
  nice: { name: "Nice", region: "Provence-Alpes-Côte d'Azur", population: "340 000 habitants", postal: "06000",
    cityContext: "Nice est la ville française avec la plus forte proportion de +65 ans (24%). L'offre en gériatrie et rééducation y est particulièrement développée.",
    clinics: "CHU de Nice (Pasteur, l'Archet), Institut Arnault Tzanck, Clinique Saint-George, Clinique Les Sources",
    localTip: "À Nice, l'audioprothèse et l'ophtalmologie sont surconsommées : un forfait audio ≥ 1 500€/oreille et une lunette premium annuelle sont vite rentabilisés." },
  nantes: { name: "Nantes", region: "Pays de la Loire", population: "320 000 habitants", postal: "44000",
    cityContext: "Nantes affiche une démographie senior en croissance rapide avec un CHU classé dans le top 5 français et une offre libérale en secteur 1 encore importante.",
    clinics: "CHU de Nantes (Hôtel-Dieu, Nord Laennec), Clinique Jules Verne, Nouvelles Cliniques Nantaises, Confluent",
    localTip: "Le CHU Nantes pratiquant peu de dépassements, une mutuelle 125% BR suffit souvent : évitez la surassurance." },
  strasbourg: { name: "Strasbourg", region: "Grand Est", population: "285 000 habitants", postal: "67000",
    cityContext: "Strasbourg bénéficie du régime local d'Alsace-Moselle qui prend en charge 90% des soins courants : le rôle de la mutuelle est différent qu'ailleurs en France.",
    clinics: "Hôpitaux Universitaires de Strasbourg (Hautepierre, Civil), Clinique Rhéna, Clinique Sainte-Anne, Clinique Sainte-Odile",
    localTip: "Régime local oblige : concentrez votre mutuelle sur l'optique, le dentaire et l'hospitalisation privée — le reste est déjà largement couvert." },
  montpellier: { name: "Montpellier", region: "Occitanie", population: "300 000 habitants", postal: "34000",
    cityContext: "Montpellier attire de nombreux retraités d'Île-de-France. Le CHU est un pôle national en ophtalmologie et cancérologie.",
    clinics: "CHU de Montpellier (Lapeyronie, Gui de Chauliac), Clinique du Parc, Clinique Saint-Roch, Polyclinique Saint-Jean",
    localTip: "Beaucoup de retraités arrivant à Montpellier oublient la période de carence dentaire : anticipez de 3 mois avant tout gros soin." },
  bordeaux: { name: "Bordeaux", region: "Nouvelle-Aquitaine", population: "260 000 habitants", postal: "33000",
    cityContext: "Bordeaux Métropole compte 800 000 habitants avec un CHU coté et un secteur privé dense. Les dépassements d'honoraires y ont augmenté de 15% en 5 ans.",
    clinics: "CHU de Bordeaux (Pellegrin, Haut-Lévêque, Saint-André), Maison de Santé Protestante Bagatelle, Clinique Bordeaux Nord, Polyclinique Bordeaux Rive Droite",
    localTip: "À Bordeaux, exigez le tiers payant sur les analyses (Laboratoires XL Bio, Cerballiance) : c'est un poste fréquent chez les seniors." },
  lille: { name: "Lille", region: "Hauts-de-France", population: "235 000 habitants", postal: "59000",
    cityContext: "Lille et sa région ont une espérance de vie légèrement inférieure à la moyenne nationale : la prévention cardiovasculaire et le dépistage sont des postes clés.",
    clinics: "CHU de Lille, Groupement des Hôpitaux de l'Institut Catholique (GHICL), Clinique de la Louvière, Polyclinique du Bois",
    localTip: "Dans le Nord, une mutuelle qui rembourse bien la kinésithérapie et les cures est un vrai plus vu la prévalence de l'arthrose et des BPCO." },
  rennes: { name: "Rennes", region: "Bretagne", population: "220 000 habitants", postal: "35000",
    cityContext: "Rennes présente l'un des meilleurs indices de santé de France avec un CHU réputé. Les cotisations mutuelle y sont 10 à 15% inférieures à la moyenne nationale.",
    clinics: "CHU de Rennes (Pontchaillou, Sud), Centre Eugène Marquis (cancérologie), Clinique La Sagesse, Hôpital Privé Sévigné",
    localTip: "En Bretagne, la téléconsultation est très utilisée à cause des déserts médicaux ruraux : vérifiez qu'elle est incluse sans plafond." },
  reims: { name: "Reims", region: "Grand Est", population: "180 000 habitants", postal: "51100",
    cityContext: "Reims compte environ 45 000 seniors avec un CHU universitaire important. Les tarifs mutuelle y sont dans la moyenne nationale.",
    clinics: "CHU de Reims (Hôpital Robert Debré, Maison Blanche), Polyclinique de Courlancy, Clinique Saint-André",
    localTip: "À Reims, pensez à inclure une garantie 'chambre particulière' à ≥ 80€/jour : la Polyclinique de Courlancy la facture au-dessus du forfait standard." },
};

export const OFFRES: Record<string, {
  label: string;
  h1Prefix: string;
  titlePrefix: string;
  intro: (city: string) => string;
  keywords: (city: string) => string;
  quoteType: string;
}> = {
  senior: {
    label: "Mutuelle Senior",
    h1Prefix: "Mutuelle senior",
    titlePrefix: "Mutuelle Senior",
    intro: (c) => `Vous habitez ${c} et cherchez une mutuelle senior adaptée après 60 ans ? Comparez les meilleures complémentaires santé seniors à ${c} : remboursements renforcés sur l'optique, le dentaire, l'audioprothèse et l'hospitalisation, sans questionnaire médical.`,
    keywords: (c) => `mutuelle senior ${c}, mutuelle senior ${c} pas chère, complémentaire santé senior ${c}, meilleure mutuelle senior ${c}, mutuelle retraité ${c}, mutuelle 60 ans ${c}, mutuelle 70 ans ${c}, comparateur mutuelle senior ${c}`,
    quoteType: "Mutuelle senior",
  },
  famille: {
    label: "Mutuelle Famille",
    h1Prefix: "Mutuelle famille",
    titlePrefix: "Mutuelle Famille",
    intro: (c) => `Protégez toute votre famille à ${c} avec une mutuelle santé famille au meilleur prix. Comparez les formules qui couvrent enfants, conjoint et parents à charge : orthodontie, optique enfant, maternité et hospitalisation.`,
    keywords: (c) => `mutuelle famille ${c}, mutuelle santé famille ${c}, meilleure mutuelle famille ${c}, mutuelle enfant ${c}, comparateur mutuelle famille ${c}, mutuelle pas chère famille ${c}`,
    quoteType: "Mutuelle famille",
  },
  "pas-chere": {
    label: "Mutuelle Pas Chère",
    h1Prefix: "Mutuelle pas chère",
    titlePrefix: "Mutuelle Pas Chère",
    intro: (c) => `Trouvez la mutuelle la moins chère à ${c} sans sacrifier vos remboursements. Notre comparateur analyse +25 assureurs et identifie l'offre santé au meilleur rapport garanties/prix pour votre code postal.`,
    keywords: (c) => `mutuelle pas chère ${c}, mutuelle moins chère ${c}, mutuelle low cost ${c}, mutuelle économique ${c}, comparateur mutuelle pas chère ${c}, mutuelle petit budget ${c}`,
    quoteType: "Mutuelle pas chère",
  },
  tns: {
    label: "Mutuelle TNS / Indépendant",
    h1Prefix: "Mutuelle TNS et indépendant",
    titlePrefix: "Mutuelle TNS Indépendant",
    intro: (c) => `Travailleur non salarié à ${c} ? Profitez d'une mutuelle TNS loi Madelin déductible fiscalement. Comparez les meilleures complémentaires santé pour auto-entrepreneurs, artisans, commerçants et professions libérales à ${c}.`,
    keywords: (c) => `mutuelle TNS ${c}, mutuelle indépendant ${c}, mutuelle auto-entrepreneur ${c}, mutuelle Madelin ${c}, mutuelle profession libérale ${c}, mutuelle artisan ${c}`,
    quoteType: "Mutuelle TNS",
  },
  entreprise: {
    label: "Mutuelle Entreprise",
    h1Prefix: "Mutuelle entreprise",
    titlePrefix: "Mutuelle Entreprise",
    intro: (c) => `Vous dirigez une entreprise à ${c} ? Mettez en place une mutuelle collective obligatoire conforme à l'ANI. Comparez les contrats groupe santé les plus compétitifs pour vos salariés à ${c} et sa région.`,
    keywords: (c) => `mutuelle entreprise ${c}, mutuelle collective ${c}, mutuelle obligatoire entreprise ${c}, contrat groupe santé ${c}, ANI mutuelle ${c}, mutuelle salariés ${c}`,
    quoteType: "Mutuelle entreprise",
  },
};

export const LOCAL_COMBOS: { offre: string; ville: string }[] = Object.keys(OFFRES).flatMap((offre) =>
  Object.keys(CITIES).map((ville) => ({ offre, ville }))
);
