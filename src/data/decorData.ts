export type ServiceCategory =
  | 'all'
  | 'wedding-rituals'
  | 'parties-milestones'
  | 'entrances-effects';

export interface DecorationService {
  id: string;
  number: string;
  name: string;
  displayTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortNote: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export type GalleryFilter =
  | 'all'
  | 'haldi-mehndi'
  | 'birthday-anniversary'
  | 'wedding-stage'
  | 'entrances-pyro';

export interface GalleryItem {
  id: string;
  title: string;
  serviceType: string;
  filter: Exclude<GalleryFilter, 'all'>;
  location: string;
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  brandName: 'DARBARI DECORATION',
  tagline: 'Darbari Touch for Every Celebration ❤️',
  heroDescription:
    'Making your special moments more beautiful with creative decoration, elegant designs and unforgettable celebrations.',
  aboutHeading: 'About Darbari Decoration',
  aboutParagraph:
    'At Darbari Decoration, we believe every celebration deserves a special touch. From beautiful Haldi and Mehndi ceremonies to birthdays, anniversaries, weddings and welcome decorations, we make your memorable moments even more special with creativity, dedication and elegant decoration.',
  phoneDisplay: '9399446918',
  phoneHref: 'tel:+919399446918',
  whatsappNumber: '919399446918',
  whatsappUrl: 'https://wa.me/919399446918',
  instagramHandle: '@darbari_decoration_kelod_hala',
  instagramUrl: 'https://www.instagram.com/darbari_decoration_kelod_hala/',
  address: 'Kelod Hala, Parkash Pump, Dewas Naka, Indore, Madhya Pradesh, India.',
  serviceArea: 'Kelod Hala, Dewas Naka, Vijay Nagar & All Across Indore',
  copyright: 'Copyright © 2026 Darbari Decoration. All Rights Reserved.',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/assets/decor/royal_stage_hero.jpg';

export const DECORATION_SERVICES: DecorationService[] = [
  {
    id: 'haldi',
    number: '01',
    name: 'Haldi Decoration',
    displayTitle: 'Haldi Decoration 💛',
    category: 'wedding-rituals',
    categoryLabel: 'Pre-Wedding Rituals · Marigold & Drapes',
    shortNote: 'Fresh marigold floral boards, yellow curtains & festive seating',
    description:
      'Vibrant yellow curtain backdrops, handcrafted HALDI marigold floral boards, hanging genda garlands, and comfortable traditional seating designed for joyful home and courtyard ceremonies.',
    image: '/assets/decor/haldi_marigold.jpg',
    imageAlt: 'Haldi decoration with bright yellow curtains, marigold garlands, and floral HALDI board',
    highlights: ['Fresh & artificial marigold garlands', 'Custom HALDI floral signboard', 'Traditional brass & floral accents'],
  },
  {
    id: 'mehndi',
    number: '02',
    name: 'Mehndi Decoration',
    displayTitle: 'Mehndi Decoration 🌿',
    category: 'wedding-rituals',
    categoryLabel: 'Pre-Wedding Rituals · Traditional Fabrics',
    shortNote: 'Rani pink & yellow drapes, gota patti hangings & colorful bolsters',
    description:
      'Lively rani pink and mustard yellow fabric drapes, gota patti floral tassels, decorative umbrellas, brass urns, and bright bolster seating crafted for vibrant Mehndi afternoons.',
    image: '/assets/decor/mehndi_drapes.jpg',
    imageAlt: 'Mehndi decoration featuring pink and yellow drapes, floral hangings, umbrellas, and colorful cushions',
    highlights: ['Colorful traditional fabric canopy', 'Gota patti & tassel hangings', 'Bolster & diwan photo seating'],
  },
  {
    id: 'birthday',
    number: '03',
    name: 'Birthday Decoration',
    displayTitle: 'Birthday Decoration 🎂',
    category: 'parties-milestones',
    categoryLabel: 'Home & Hall Parties · Custom Balloons',
    shortNote: 'Foil name letters, number balloons, pastel arches & curtain shimmer',
    description:
      'Personalized birthday wall setups with metallic name & age foil balloons, ceiling balloon clusters, shimmer ribbons, and cozy home or party-hall styling tailored to any age.',
    image: '/assets/decor/birthday_balloon.jpg',
    imageAlt: 'Birthday balloon decoration with silver HAPPY BIRTHDAY foil letters, number 26, and pink white balloons',
    highlights: ['Custom name & age foil balloons', 'Pastel, chrome & metallic themes', 'Home living room or hall setups'],
  },
  {
    id: 'anniversary',
    number: '04',
    name: 'Anniversary Decoration',
    displayTitle: 'Anniversary Decoration 💍',
    category: 'parties-milestones',
    categoryLabel: 'Romantic Room & Backdrop · Rose Petals',
    shortNote: 'Pink & red balloon clusters, rose petals, fairy lights & candles',
    description:
      'Warm romantic room and backdrop styling featuring pink and deep red balloons, Happy Anniversary foil letters, glowing curtain fairy lights, candle pathways, and fresh rose petals.',
    image: '/src/assets/images/anniversary_romantic_setup_1797155604479.jpg',
    imageAlt: 'Romantic pink and red anniversary room setup with rose petals, candles, fairy lights, and balloons',
    highlights: ['Heart & rose petal floor styling', 'Warm curtain fairy-light backdrop', 'Surprise hotel or home room setup'],
  },
  {
    id: 'wedding',
    number: '05',
    name: 'Wedding Decoration',
    displayTitle: 'Wedding Decoration',
    category: 'wedding-rituals',
    categoryLabel: 'Ceremony & Reception · Floral Mandap',
    shortNote: 'Maroon & cream pleated drapes, fresh floral arches & couple sofa',
    description:
      'Graceful wedding reception and ceremony setups combining pleated satin curtains, fresh marigold and rose arches, traditional brass lamps, and comfortable royal couple seating.',
    image: '/src/assets/images/wedding_simple_stage_1797155605847.jpg',
    imageAlt: 'Traditional Indian wedding stage with cream and maroon drapes, marigold garlands, and classic couple sofa',
    highlights: ['Fresh marigold & rose garlands', 'Classic cream-gold couple sofa', 'Complete hall & garden drapery'],
  },
  {
    id: 'engagement',
    number: '06',
    name: 'Engagement Decoration',
    displayTitle: 'Engagement Decoration',
    category: 'wedding-rituals',
    categoryLabel: 'Ring Ceremony · Floral Ring Arch',
    shortNote: 'Circular floral ring backdrop, ivory drapes & warm fairy lights',
    description:
      'Elegant ring ceremony backdrops anchored by circular pastel floral arches, pleated ivory drapery, soft fairy lighting, and matching floral side pedestals for memorable couple portraits.',
    image: '/src/assets/images/engagement_ring_backdrop_1797155604605.jpg',
    imageAlt: 'Engagement ceremony ring backdrop with pastel pink and white flowers, ivory drapes, and cream loveseat',
    highlights: ['Circular floral ring frame', 'Blush, ivory & peach flower palette', 'Loveseat & floral pedestal styling'],
  },
  {
    id: 'welcome',
    number: '07',
    name: 'Welcome Decoration',
    displayTitle: 'Welcome Decoration',
    category: 'entrances-effects',
    categoryLabel: 'Home & Venue Entrances · Flower Rangoli',
    shortNote: 'Fresh flower rangoli, brass urli bowls & marigold doorway torans',
    description:
      'Warm traditional Indian hospitality at your doorstep—intricate marigold and rose petal rangolis, floating flower brass urlis, and lush doorway torans for weddings, griha pravesh, and festivals.',
    image: '/src/assets/images/welcome_flower_rangoli_1797155605723.jpg',
    imageAlt: 'Traditional Indian entrance welcome flower rangoli with marigold petals, brass urli, and doorway garlands',
    highlights: ['Handcrafted fresh petal rangoli', 'Brass urli with floating blossoms', 'Doorway & gate floral torans'],
  },
  {
    id: 'stage',
    number: '08',
    name: 'Stage Decoration',
    displayTitle: 'Stage Decoration',
    category: 'wedding-rituals',
    categoryLabel: 'Royal Champagne & Gold · Candlelight',
    shortNote: 'Champagne silk canopy, golden floral framing & warm candlelight',
    description:
      'Rich black, champagne, and royal gold draped stages with tufted couple seating, lush overhead florals, and warm pillar candle clusters crafted for evening receptions and sangeet nights.',
    image: '/assets/decor/royal_stage_hero.jpg',
    imageAlt: 'Royal black and gold stage decoration with draped champagne curtains, warm candles, and tufted sofa',
    highlights: ['Draped champagne & gold canopy', 'Warm lantern & pillar candlelight', 'Royal tufted couple seating'],
  },
  {
    id: 'balloon',
    number: '09',
    name: 'Balloon Decoration',
    displayTitle: 'Balloon Decoration',
    category: 'parties-milestones',
    categoryLabel: 'Entrances & Arches · Festive Styling',
    shortNote: 'Organic gold, pearl white & pastel balloon arches and welcome gates',
    description:
      'Custom organic balloon arches, welcome gates, and party hall frames combining metallic gold, pearl white, and pastel balloons with floral touches and personalized welcome boards.',
    image: '/src/assets/images/balloon_arch_gate_1797155607611.jpg',
    imageAlt: 'Metallic gold, white, and peach balloon arch welcome gate with custom celebration board',
    highlights: ['Organic balloon arches & columns', 'Custom wooden welcome easel', 'Birthday, baby shower & naming decor'],
  },
  {
    id: 'pyro',
    number: '10',
    name: 'Pyro & Special Effects',
    displayTitle: 'Pyro & Special Effects',
    category: 'entrances-effects',
    categoryLabel: 'Grand Entries · Cold Sparkler Fountains',
    shortNote: 'Synchronized cold pyro sparklers for bride, groom & VIP entries',
    description:
      'Dramatic yet indoor-safe cold pyro sparkler fountains along red-carpet walkways and stages, creating unforgettable golden spark moments for couple entries, varmala, and cake cutting.',
    image: '/src/assets/images/pyro_cold_sparklers_1797155606070.jpg',
    imageAlt: 'Cold pyro golden sparkler fountains illuminating a red carpet Indian wedding couple entry',
    highlights: ['Low-smoke cold sparkler fountains', 'Synchronized varmala & entry cue', 'Operated by trained crew'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-royal-stage',
    title: 'Royal Gold & Champagne Canopy Stage',
    serviceType: 'Stage Decoration',
    filter: 'wedding-stage',
    location: 'Dewas Naka, Indore',
    caption: 'Draped champagne silk canopy with tufted royal sofa, overhead floral arch, and warm candle clusters.',
    image: '/assets/decor/royal_stage_hero.jpg',
    imageAlt: 'Royal gold and black stage decoration setup in Indore',
    featured: true,
  },
  {
    id: 'gal-haldi-board',
    title: 'Traditional Yellow Curtain & Marigold Haldi',
    serviceType: 'Haldi Decoration',
    filter: 'haldi-mehndi',
    location: 'Kelod Hala, Indore',
    caption: 'Handcrafted marigold HALDI frame centered on pleated yellow curtains with genda flower strings.',
    image: '/assets/decor/haldi_marigold.jpg',
    imageAlt: 'Yellow curtain Haldi decoration with marigold HALDI signboard',
  },
  {
    id: 'gal-mehndi-drapes',
    title: 'Rani Pink & Mustard Mehndi Canopy',
    serviceType: 'Mehndi Decoration',
    filter: 'haldi-mehndi',
    location: 'Vijay Nagar, Indore',
    caption: 'Festive pink and yellow fabric drapes, gota patti hangings, traditional umbrellas, and colorful cushions.',
    image: '/assets/decor/mehndi_drapes.jpg',
    imageAlt: 'Pink and yellow Mehndi backdrop with cushions and brass urns',
  },
  {
    id: 'gal-birthday-ayushi',
    title: 'Custom Pink & Silver 26th Birthday Setup',
    serviceType: 'Birthday Decoration',
    filter: 'birthday-anniversary',
    location: 'Indore Home Celebration',
    caption: 'Silver foil name and age balloons paired with pastel pink ceiling balloons and rose centerpiece.',
    image: '/assets/decor/birthday_balloon.jpg',
    imageAlt: 'Home birthday balloon decoration with silver foil letters and pink balloons',
  },
  {
    id: 'gal-anniversary-room',
    title: 'Romantic Pink & Red Anniversary Surprise',
    serviceType: 'Anniversary Decoration',
    filter: 'birthday-anniversary',
    location: 'AB Road, Indore',
    caption: 'Fairy-light sheer curtain backdrop, red rose petals, tea-light candles, and pink-maroon balloon garland.',
    image: '/src/assets/images/anniversary_romantic_setup_1797155604479.jpg',
    imageAlt: 'Romantic pink and red anniversary surprise room setup',
  },
  {
    id: 'gal-wedding-stage',
    title: 'Classic Maroon & Marigold Wedding Stage',
    serviceType: 'Wedding Decoration',
    filter: 'wedding-stage',
    location: 'Dewas Naka Marriage Garden',
    caption: 'Traditional cream and maroon drapes, fresh marigold and rose arch, brass diyas, and couple sofa.',
    image: '/src/assets/images/wedding_simple_stage_1797155605847.jpg',
    imageAlt: 'Simple traditional Indian wedding reception stage setup',
  },
  {
    id: 'gal-engagement-ring',
    title: 'Pastel Floral Ring Ceremony Backdrop',
    serviceType: 'Engagement Decoration',
    filter: 'wedding-stage',
    location: 'Indore Banquet Hall',
    caption: 'Blush pink and ivory circular flower ring frame over pleated curtains with warm fairy lights.',
    image: '/src/assets/images/engagement_ring_backdrop_1797155604605.jpg',
    imageAlt: 'Circular floral engagement ring stage backdrop',
  },
  {
    id: 'gal-welcome-rangoli',
    title: 'Doorway Flower Rangoli & Marigold Toran',
    serviceType: 'Welcome Decoration',
    filter: 'entrances-pyro',
    location: 'Kelod Hala Residence',
    caption: 'Fresh marigold and rose petal floor rangoli centered with a brass urli and doorway garlands.',
    image: '/src/assets/images/welcome_flower_rangoli_1797155605723.jpg',
    imageAlt: 'Traditional Indian flower rangoli and marigold doorway welcome setup',
  },
  {
    id: 'gal-balloon-gate',
    title: 'Gold & Peach Welcome Balloon Arch',
    serviceType: 'Balloon Decoration',
    filter: 'entrances-pyro',
    location: 'Indore Party Hall',
    caption: 'Organic metallic gold, white, and peach balloon entrance arch paired with a customized welcome board.',
    image: '/src/assets/images/balloon_arch_gate_1797155607611.jpg',
    imageAlt: 'Balloon arch welcome gate at an Indian celebration',
  },
  {
    id: 'gal-pyro-entry',
    title: 'Cold Pyro Couple Entry Walkway',
    serviceType: 'Pyro & Special Effects',
    filter: 'entrances-pyro',
    location: 'Indore Lawn Reception',
    caption: 'Synchronized cold pyro sparklers lighting up a red-carpet bride and groom entry.',
    image: '/src/assets/images/pyro_cold_sparklers_1797155606070.jpg',
    imageAlt: 'Cold pyro sparklers along Indian wedding red carpet',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Creative & Unique Decoration',
    description:
      'Custom color palettes, handcrafted floral signboards, and fresh fabric combinations tailored to your family event and venue.',
  },
  {
    number: '02',
    title: 'Beautiful Event Setups',
    description:
      'Clean, photogenic backdrops, well-proportioned balloon arches, and tidy lighting designed to look great both in person and on camera.',
  },
  {
    number: '03',
    title: 'Professional Service',
    description:
      'On-time setup and teardown across Kelod Hala, Dewas Naka, and Indore by an experienced local team you can rely on.',
  },
  {
    number: '04',
    title: 'Affordable Packages',
    description:
      'Transparent local pricing with flexible options for intimate home celebrations as well as full hall and marriage garden events.',
  },
  {
    number: '05',
    title: 'Attention to Every Detail',
    description:
      'Crisp curtain pleating, balanced floral density, neat wiring, and thoughtful accents from the welcome gate to the main stage.',
  },
  {
    number: '06',
    title: 'Making Every Celebration Special',
    description:
      'Dedicated care and warmth on every booking so you and your guests can relax and enjoy your cherished celebration.',
  },
];
