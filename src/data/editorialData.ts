export interface DestinationGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'square' | 'tall';
  objectPosition?: string;
}

export interface DestinationExperienceItem {
  index: string;
  title: string;
  detail: string;
}

export interface DestinationEntry {
  slug: 'amboseli' | 'maasai-mara' | 'lake-naivasha';
  number: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  region: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  landscapeHeading: string;
  landscapeBody: string[];
  landscapeImage: string;
  landscapeAlt: string;
  wildlifeHeading: string;
  wildlifeBody: string[];
  wildlifeImage: string;
  wildlifeAlt: string;
  seasonalFeature?: {
    label: string;
    heading: string;
    body: string[];
    image: string;
    alt: string;
  };
  experiences: DestinationExperienceItem[];
  gallery: DestinationGalleryItem[];
  enquiryHeadline: string;
  enquiryCopy: string;
}

export interface PackageTemplateItem {
  slug: string;
  index: string;
  statusLabel: string;
  titlePlaceholder: string;
  regionFocus: string;
  durationPlaceholder: string;
  overviewPlaceholder: string;
  coverImage: string;
  coverAlt: string;
  itinerarySlots: Array<{
    dayLabel: string;
    headingPlaceholder: string;
    descriptionPlaceholder: string;
  }>;
  inclusionsPlaceholder: string[];
  exclusionsPlaceholder: string[];
}

export const PHOTOS = {
  amboseliKilimanjaro: '/src/assets/images/amboseli_elephants_kilimanjaro_1796468950758.jpg',
  maraSavannahSafari: '/src/assets/images/maasai_mara_savannah_safari_1796468951270.jpg',
  naivashaLake: '/assets/aistudio/Naivasha_a2d2ac47.jpeg',
  naivashaFlamingos: '/assets/aistudio/Naivasha_Flamingoes_b171070f.jpeg',
  maraMigration: '/src/assets/images/mara_great_migration_wildlife_1796468951501.jpg',
  acaciaGiraffePortrait: '/src/assets/images/kenya_acacia_portrait_editorial_1796468953037.jpg',
  savannahSunset: '/src/assets/images/african_sunset_wilderness_camp_1796468952643.jpg',
} as const;

export const AGENCY_CONTACT = {
  companyName: 'Travel Adventures Unlimited',
  phoneDisplay: '0705486680',
  phoneHref: 'tel:0705486680',
  whatsappHref:
    'https://wa.me/254705486680?text=Hello%20Travel%20Adventures%20Unlimited%2C%20I%20would%20like%20to%20request%20a%20safari%20quotation.',
  emailPlaceholder: '[Email address placeholder — add official agency email]',
  addressPlaceholder: '[Physical office address placeholder — Nairobi, Kenya]',
  socialsPlaceholder: [
    { label: 'Instagram', value: '[Instagram handle placeholder]' },
    { label: 'Facebook', value: '[Facebook page placeholder]' },
  ],
} as const;

export const DESTINATIONS: DestinationEntry[] = [
  {
    slug: 'amboseli',
    number: '01',
    name: 'Amboseli National Park',
    shortName: 'Amboseli',
    categoryLabel: 'Southern Rift · Plains & Kilimanjaro',
    region: 'Kajiado County, Kenya',
    summary:
      'Sweeping alkaline plains fed by underground meltwater springs, celebrated for free-ranging elephant families moving beneath the snow-crowned profile of Mount Kilimanjaro.',
    heroImage: PHOTOS.amboseliKilimanjaro,
    heroAlt: 'Elephant herd crossing Amboseli dust plains with Mount Kilimanjaro rising in morning light',
    heroCaption: 'Fig. 01 — Early morning elephants crossing the Amboseli basin beneath Mount Kilimanjaro.',
    landscapeHeading: 'The Landscape',
    landscapeBody: [
      'Spread across the basin northwest of Mount Kilimanjaro, Amboseli is defined by vast openness. Pale dust plains meet emerald marshes fed silently from volcanic rock beneath the mountain, creating striking contrasts throughout the day.',
      'In the cool hours after sunrise and again toward dusk, atmospheric haze lifts to reveal Kilimanjaro climbing starkly above the southern horizon—turning every track across the lakebed into a natural observatory.',
    ],
    landscapeImage: PHOTOS.acaciaGiraffePortrait,
    landscapeAlt: 'Umbrella acacia tree and giraffe across open golden Kenyan grassland',
    wildlifeHeading: 'Elephants & Open Plains Wildlife',
    wildlifeBody: [
      'Amboseli is renowned across East Africa for its long-studied elephant herds, often crossing open corridors in calm matriarchal lines with calves walking close beside their elders.',
      'Around the permanent swamps and acacia woodlands, visitors encounter Cape buffalo, plains zebra, wildebeest, Maasai giraffe, lions, and prolific waterbirds drawn to the spring-fed wetlands.',
    ],
    wildlifeImage: PHOTOS.amboseliKilimanjaro,
    wildlifeAlt: 'Matriarch and elephant family trekking across open Amboseli plains',
    experiences: [
      {
        index: '01',
        title: 'Sunrise & Sunset Game Drives',
        detail:
          'Extended drives timed to clear morning visibility on Mount Kilimanjaro and golden low-angle light across the southern plains.',
      },
      {
        index: '02',
        title: 'Patient Wildlife Observation',
        detail:
          'Unrushed stops along swamp margins and seasonal dust corridors where elephant herds gather, bathe, and graze.',
      },
      {
        index: '03',
        title: 'Documentary Field Photography',
        detail:
          'Open vistas and uncluttered horizons ideal for wide-angle mountain-and-wildlife framing as well as intimate behavioral studies.',
      },
    ],
    gallery: [
      {
        id: 'amb-1',
        src: PHOTOS.amboseliKilimanjaro,
        alt: 'Elephants beneath Mount Kilimanjaro in early morning light',
        caption: 'Matriarchal herd crossing the western flats toward Observation Hill.',
        aspect: 'wide',
        objectPosition: 'center center',
      },
      {
        id: 'amb-2',
        src: PHOTOS.acaciaGiraffePortrait,
        alt: 'Giraffe standing beside an acacia on golden grassland',
        caption: 'Acacia edges bordering the dry basin.',
        aspect: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'amb-3',
        src: PHOTOS.savannahSunset,
        alt: 'Elephants silhouetted against a deep amber African dusk',
        caption: 'Evening silhouette across the plains at twilight.',
        aspect: 'square',
        objectPosition: 'center center',
      },
    ],
    enquiryHeadline: 'Plan a journey to Amboseli',
    enquiryCopy:
      'Share your preferred travel dates and group details so we can prepare a tailored Amboseli safari quotation.',
  },
  {
    slug: 'maasai-mara',
    number: '02',
    name: 'Maasai Mara National Reserve',
    shortName: 'Maasai Mara',
    categoryLabel: 'Southwest Kenya · Open Savannah',
    region: 'Narok County, Kenya',
    summary:
      'An expansive sea of golden grasslands, riverine forests, and escarpment ridges home to dense predator populations, the Big Five, and the seasonal Great Migration.',
    heroImage: PHOTOS.maraSavannahSafari,
    heroAlt: 'Open safari vehicle in golden Maasai Mara savannah grass facing distant wildlife at sunset',
    heroCaption: 'Fig. 02 — Late afternoon light across the open grasslands of the Maasai Mara.',
    landscapeHeading: 'The Great Wilderness',
    landscapeBody: [
      'Bordering the northern reach of the Serengeti ecosystem, the Maasai Mara unfolds in broad waves of red-oat grass dotted by flat-topped acacia trees and bisected by the winding Mara and Talek rivers.',
      'Its open topography grants extraordinary sightlines: storms gather across distant plateaus while afternoon sun picks out rocky kopjes, river bends, and long lines of grazing herds.',
    ],
    landscapeImage: PHOTOS.savannahSunset,
    landscapeAlt: 'Glowing twilight sky above silhouettes of acacia trees and plains elephants',
    wildlifeHeading: 'The Big Five & Savannah Predators',
    wildlifeBody: [
      'Year-round resident wildlife sustains one of Africa’s richest ecosystems, offering sightings of lion prides, leopards resting along riverine branches, cheetahs scanning open ridges, elephants, buffalo, and black rhino.',
      'Beyond the Big Five, spotted hyena, bat-eared fox, Topi, Thomson’s gazelle, and over 450 recorded bird species animate every hour in the field.',
    ],
    wildlifeImage: PHOTOS.maraSavannahSafari,
    wildlifeAlt: 'Safari vehicle observing wildlife across golden grassland at sunset',
    seasonalFeature: {
      label: 'Seasonal Natural Spectacle · Typically July – October',
      heading: 'The Great Migration',
      body: [
        'For a distinct seasonal window—generally between July and October depending on rainfall patterns—vast herds of wildebeest and plains zebra move north into the reserve.',
        'Rather than occurring year-round, this migratory passage brings intense drama along the steep banks of the Mara River during temporary crossing windows. Because wildlife movement shifts with rain and pasture, timing is always planned around seasonal conditions.',
      ],
      image: PHOTOS.maraMigration,
      alt: 'Herds of wildebeest and zebras crossing sunlit river water during the seasonal Great Migration',
    },
    experiences: [
      {
        index: '01',
        title: 'Full-Day Savannah Game Drives',
        detail:
          'Exploring rolling plains, granite kopjes, and river loops away from busier tracks as light shifts through the day.',
      },
      {
        index: '02',
        title: 'Big Cat & Predator Tracking',
        detail:
          'Dawn and late-afternoon field excursions reading fresh tracks, alarm calls, and hunting territories along ridgelines.',
      },
      {
        index: '03',
        title: 'Seasonal Migration Viewing',
        detail:
          'Patiently positioned river-corridor observation scheduled exclusively within the seasonal migration months.',
      },
    ],
    gallery: [
      {
        id: 'mara-1',
        src: PHOTOS.maraMigration,
        alt: 'Wildebeest and zebra crossing Mara River amidst sunlit water spray',
        caption: 'Seasonal Mara River passage during peak migration movement.',
        aspect: 'wide',
      },
      {
        id: 'mara-2',
        src: PHOTOS.maraSavannahSafari,
        alt: 'Safari cruiser in golden Mara grassland at sundown',
        caption: 'Field observation along quiet southern grassland tracks.',
        aspect: 'square',
      },
      {
        id: 'mara-3',
        src: PHOTOS.acaciaGiraffePortrait,
        alt: 'Giraffe beside an umbrella acacia tree on golden savannah',
        caption: 'Solitary acacia landmarks on the open plateau.',
        aspect: 'tall',
      },
    ],
    enquiryHeadline: 'Enquire about the Maasai Mara',
    enquiryCopy:
      'Let us know whether you are aiming for quiet green-season game viewing or the seasonal July–October migration window.',
  },
  {
    slug: 'lake-naivasha',
    number: '03',
    name: 'Lake Naivasha',
    shortName: 'Lake Naivasha',
    categoryLabel: 'Central Rift Valley · Freshwater Sanctuary',
    region: 'Nakuru County, Kenya',
    summary:
      'A high-altitude freshwater lake framed by yellow-barked fever trees and misted volcanic hills, offering calm boat excursions among hippos, fish eagles, and shoreline grazers.',
    heroImage: PHOTOS.naivashaFlamingos,
    heroAlt: 'Flock of pink flamingos wading along the grassy shoreline of Lake Naivasha beneath bright Rift Valley skies',
    heroCaption: 'Fig. 03 — Pink flamingos gathering along the sunlit reeds of Lake Naivasha.',
    landscapeHeading: 'The Lake & Rift Escarpment',
    landscapeBody: [
      'Sitting at roughly 1,880 metres in the Great Rift Valley, Lake Naivasha brings a quiet waterborne cadence to a Kenyan journey—replacing dusty savannah tracks with clear blue bays, tiny islands, and wide escarpment horizons.',
      'Acacia trees and lush grassy wetlands border the open water beneath panoramic views of surrounding volcanic ridges.',
    ],
    landscapeImage: PHOTOS.naivashaLake,
    landscapeAlt: 'Panoramic blue waters of Lake Naivasha with an island, green shoreline marsh, and single acacia tree beneath Rift Valley hills',
    wildlifeHeading: 'Birdlife & Hippo Habitats',
    wildlifeBody: [
      'Shallow reedbeds and shoreline flats draw remarkable birdlife—including dense gatherings of flamingos wading across quiet bays alongside African fish eagles, pelicans, kingfishers, and herons.',
      'Beyond the shallows, hippo pods rest in sheltered channels while giraffe, waterbuck, and plains grazers move along nearby acacia woodlands.',
    ],
    wildlifeImage: PHOTOS.naivashaFlamingos,
    wildlifeAlt: 'Hundreds of pink flamingos standing in shallow Lake Naivasha waters beside green shoreline grasses',
    experiences: [
      {
        index: '01',
        title: 'Guided Boat Excursions',
        detail:
          'Quiet early-morning and late-afternoon water crossings gliding past resting hippo pods and shoreline bird rookeries.',
      },
      {
        index: '02',
        title: 'Shoreline & Sanctuary Walks',
        detail:
          'Unhurried walking paths among acacia trees and grazing plains game where calm sanctuary terrain permits.',
      },
      {
        index: '03',
        title: 'Slow Rift Valley Pacing',
        detail:
          'An effortless day trip from Nairobi or a restful freshwater pause linking wider Kenyan safari routes.',
      },
    ],
    gallery: [
      {
        id: 'naiv-1',
        src: PHOTOS.naivashaLake,
        alt: 'Deep blue waters of Lake Naivasha with small island and foreground acacia tree',
        caption: 'Rift Valley hills overlooking Lake Naivasha and its mid-lake island.',
        aspect: 'wide',
      },
      {
        id: 'naiv-2',
        src: PHOTOS.naivashaFlamingos,
        alt: 'Pink flamingos wading in shallow green-bordered waters at Lake Naivasha',
        caption: 'Flamingos feeding along the sunlit grassy shoreline.',
        aspect: 'portrait',
      },
      {
        id: 'naiv-3',
        src: PHOTOS.acaciaGiraffePortrait,
        alt: 'Giraffe beside acacia tree in soft Rift Valley light',
        caption: 'Plains grazers wandering near the acacia woodlands.',
        aspect: 'square',
      },
    ],
    enquiryHeadline: 'Enquire about Lake Naivasha',
    enquiryCopy:
      'Request a tailored quotation for a day trip from Nairobi or as part of a multi-destination Rift Valley journey.',
  },
];

export const PACKAGE_TEMPLATES: PackageTemplateItem[] = [
  {
    slug: 'amboseli-safari-template',
    index: '01',
    statusLabel: 'Editable Package Template · Quotation on Request',
    titlePlaceholder: '[Package Title Placeholder — e.g., Amboseli Wilderness Journey]',
    regionFocus: 'Amboseli National Park',
    durationPlaceholder: '[Duration Placeholder — e.g., Multi-Day / Custom Nights]',
    overviewPlaceholder:
      'Template slot prepared for Travel Adventures Unlimited. Final package title, accommodation tier, confirmed daily routing, and pricing will be populated once finalised.',
    coverImage: PHOTOS.amboseliKilimanjaro,
    coverAlt: 'Elephants crossing Amboseli plains with Mount Kilimanjaro',
    itinerarySlots: [
      {
        dayLabel: 'Day 01',
        headingPlaceholder: '[Arrival & First Field Excursion Placeholder]',
        descriptionPlaceholder:
          '[Insert confirmed departure timing from Nairobi, transfer notes, and afternoon game-drive schedule for Amboseli.]',
      },
      {
        dayLabel: 'Day 02',
        headingPlaceholder: '[Full-Day Plains Exploration Placeholder]',
        descriptionPlaceholder:
          '[Insert sunrise Kilimanjaro viewing, swamp corridor game drives, and midday rest details once confirmed.]',
      },
      {
        dayLabel: 'Day 03',
        headingPlaceholder: '[Morning Drive & Return Transfer Placeholder]',
        descriptionPlaceholder:
          '[Insert final morning wildlife drive and return schedule or onward connection details.]',
      },
    ],
    inclusionsPlaceholder: [
      '[Transport & safari vehicle specification placeholder]',
      '[Park entry & conservation fee inclusion note placeholder]',
      '[Accommodation & meal-plan basis placeholder]',
    ],
    exclusionsPlaceholder: [
      '[International flights, visas & travel insurance placeholder]',
      '[Optional excursions & personal expenses placeholder]',
    ],
  },
  {
    slug: 'maasai-mara-safari-template',
    index: '02',
    statusLabel: 'Editable Package Template · Quotation on Request',
    titlePlaceholder: '[Package Title Placeholder — e.g., Maasai Mara Savannah Expedition]',
    regionFocus: 'Maasai Mara National Reserve',
    durationPlaceholder: '[Duration Placeholder — e.g., Multi-Day / Custom Nights]',
    overviewPlaceholder:
      'Reusable Maasai Mara itinerary framework ready for confirmed camp partnerships, seasonal migration dates (typically July–October), and private quotation rates.',
    coverImage: PHOTOS.maraSavannahSafari,
    coverAlt: 'Maasai Mara savannah game drive at golden sunset',
    itinerarySlots: [
      {
        dayLabel: 'Day 01',
        headingPlaceholder: '[Route to the Mara & Sunset Drive Placeholder]',
        descriptionPlaceholder:
          '[Insert road or regional flight transfer schedule and opening afternoon game drive through the reserve.]',
      },
      {
        dayLabel: 'Day 02',
        headingPlaceholder: '[Extended Savannah & River Corridor Viewing Placeholder]',
        descriptionPlaceholder:
          '[Insert full-day reserve exploration notes; seasonal migration river viewpoints when travelling July–October.]',
      },
      {
        dayLabel: 'Day 03',
        headingPlaceholder: '[Dawn Predator Tracking & Departure Placeholder]',
        descriptionPlaceholder:
          '[Insert closing early morning drive and return transfer schedule.]',
      },
    ],
    inclusionsPlaceholder: [
      '[Confirmed guiding & field vehicle placeholder]',
      '[Reserve conservation fee structure placeholder]',
      '[Camp or lodge accommodation tier placeholder]',
    ],
    exclusionsPlaceholder: [
      '[Discretionary gratuities & drinks placeholder]',
      '[Optional balloon flight or cultural visit add-ons placeholder]',
    ],
  },
  {
    slug: 'lake-naivasha-escape-template',
    index: '03',
    statusLabel: 'Editable Package Template · Quotation on Request',
    titlePlaceholder: '[Package Title Placeholder — e.g., Lake Naivasha Rift Valley Escape]',
    regionFocus: 'Lake Naivasha',
    durationPlaceholder: '[Duration Placeholder — e.g., Day Trip or Overnight Stay]',
    overviewPlaceholder:
      'Structured template for Lake Naivasha excursions and overnight Rift Valley pairings. Confirmed timings, boat operators, and rates are supplied directly by quotation.',
    coverImage: PHOTOS.naivashaLake,
    coverAlt: 'Lake Naivasha tranquil waters with acacia shoreline and wildlife',
    itinerarySlots: [
      {
        dayLabel: 'Day 01',
        headingPlaceholder: '[Rift Valley Ascent & Boat Excursion Placeholder]',
        descriptionPlaceholder:
          '[Insert Nairobi departure details, scenic Rift Valley viewpoint pause, and Lake Naivasha boat schedule.]',
      },
      {
        dayLabel: 'Day 02',
        headingPlaceholder: '[Morning Lakeshore Walk & Onward Route Placeholder]',
        descriptionPlaceholder:
          '[Optional overnight extension placeholder or same-day return arrival window.]',
      },
    ],
    inclusionsPlaceholder: [
      '[Road transport & boat excursion placeholder]',
      '[Local guiding & entry fee placeholder]',
    ],
    exclusionsPlaceholder: [
      '[Meals or overnight accommodation unless specified placeholder]',
      '[Personal purchases & optional activities placeholder]',
    ],
  },
];
