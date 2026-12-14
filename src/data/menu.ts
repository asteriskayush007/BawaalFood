export type CategoryId = 'ROLLS' | 'MOMOS' | 'CHINESE' | 'RICE & NOODLES';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  hindiName: string;
  tagline: string;
  hinglishCopy: string;
  description: string;
  count: number;
  image: string;
  accentColor: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  isVeg: boolean;
  portion: string;
  price: number;
  halfPrice?: number;
  styleOptions?: string[];
  description: string;
  image: string;
  featuredBadge?: string;
  isSpicy?: boolean;
  isAvailable?: boolean;
  manualStatus?: string;
}

export interface ComboOffer {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  serves: string;
  scheduleTag: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  isVeg: boolean;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'ROLLS',
    name: 'ROLLS',
    hindiName: 'तवा काठी रोल्स',
    tagline: 'Flaky Tawa Rolls',
    hinglishCopy: 'Garma-Garam Paratha, Full-On Swad!',
    description:
      'Hand-tossed layered parathas packed with charcoal-seared tikkas & rich mint chutney.',
    count: 17,
    image: '/images/food/originals/hero-roll.jpg',
    accentColor: '#D92720',
  },
  {
    id: 'MOMOS',
    name: 'MOMOS',
    hindiName: 'हिमालयन मोमोज़',
    tagline: 'Himalayan Dumplings',
    hinglishCopy: 'Steamed, Crispy ya Tandoori — Dil Maange More!',
    description:
      'Delicate bamboo-steamed, crispy panko crunch & clay-oven tandoori dumplings.',
    count: 15,
    image: '/images/food/originals/hero-momos.jpg',
    accentColor: '#F07824',
  },
  {
    id: 'CHINESE',
    name: 'CHINESE',
    hindiName: 'देसी चाइनीज़ तड़का',
    tagline: 'Wok-Charred Starters',
    hinglishCopy: 'Teekha, Tangy aur Wok-Fired Dhamaka!',
    description:
      'High-flame chilli glazes, succulent chicken lollipops, crisp wontons & zesty Manchurian.',
    count: 14,
    image: '/images/food/originals/hero-chinese.jpg',
    accentColor: '#164B35',
  },
  {
    id: 'RICE & NOODLES',
    name: 'RICE & NOODLES',
    hindiName: 'वॉक राइस और नूडल्स',
    tagline: 'Wok-Tossed Mains',
    hinglishCopy: 'Bhookh Badi Ho Toh Yehi Sahi Hai!',
    description:
      'Aromatic fried rice & stir-fried chowmein seared in roaring iron woks with fresh garden crunch.',
    count: 11,
    image: '/images/food/originals/hero-noodles.jpg',
    accentColor: '#FFC928',
  },
];

export const HERO_DISHES = [
  {
    id: 'hero-momo',
    label: 'MOMOS',
    hindi: 'गरमा गरम मोमोज़',
    dishName: 'Classic Himalayan Momos',
    price: 120,
    category: 'MOMOS' as CategoryId,
    copy: 'Steamed. Tandoori. Crispy — har bite mein fiery chutney ka tadka!',
    image: '/images/food/originals/hero-momo-blend.png',
  },
  {
    id: 'hero-roll',
    label: 'KATHI ROLLS',
    hindi: 'फ्लेकी तवा रोल्स',
    dishName: 'Smoky Chicken Kathi Roll',
    price: 120,
    category: 'ROLLS' as CategoryId,
    copy: 'Hand-tossed flaky paratha aur charcoal-grilled tikka ka asli desi combo!',
    image: '/images/food/originals/hero-roll-blend.png',
  },
  {
    id: 'hero-chicken',
    label: 'CHINESE',
    hindi: 'तीखा वॉक धमाका',
    dishName: 'Chicken Chilli & Lollipops',
    price: 220,
    category: 'CHINESE' as CategoryId,
    copy: 'High-flame wok se seedha aapki plate — crispy, spicy, aur full bawaal!',
    image: '/images/food/originals/hero-chicken-blend.png',
  },
  {
    id: 'hero-noodles',
    label: 'NOODLES',
    hindi: 'स्ट्रीट हक्का नूडल्स',
    dishName: 'Street Style Hakka Noodles',
    price: 150,
    category: 'RICE & NOODLES' as CategoryId,
    copy: 'Desi street-style wok-tossed noodles with roasted garlic & fresh crunch!',
    image: '/images/food/originals/hero-noodles-blend.png',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // ==================== CATEGORY 1: ROLLS (17) ====================
  {
    id: 'chicken-kathi-roll',
    name: 'Chicken Kathi Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 120,
    description:
      'Flaky hand-tossed layered paratha rolled with charcoal-grilled marinated chicken tikka and mint chutney.',
    image: '/images/food/dishes/chicken-kathi-roll.jpg',
    featuredBadge: 'SIGNATURE',
  },
  {
    id: 'egg-chicken-kathi-roll',
    name: 'Egg Chicken Kathi Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL (DOUBLE EGG)',
    price: 140,
    description:
      'Double egg layered paratha wrapped around smoky spiced chicken strips, crisp pickled onions, and zesty masala.',
    image: '/images/food/dishes/egg-chicken-kathi-roll.jpg',
  },
  {
    id: 'chicken-malai-roll',
    name: 'Chicken Malai Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 150,
    description:
      'Creamy cardamom and cashew-marinated succulent chicken morsels wrapped in a velvety soft paratha.',
    image: '/images/food/dishes/chicken-malai-roll.jpg',
  },
  {
    id: 'chicken-seekh-roll',
    name: 'Chicken Seekh Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 140,
    description:
      'Juicy minced chicken seekh kebab chargrilled on skewers, sliced and rolled with chaat masala and lime.',
    image: '/images/food/dishes/chicken-seekh-roll.jpg',
  },
  {
    id: 'chicken-achari-roll',
    name: 'Chicken Achari Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 130,
    description:
      'Tangy pickled spice marinade infused into tender chicken chunks, rolled with crunchy julienned bell peppers.',
    image: '/images/food/dishes/chicken-achari-roll.jpg',
  },
  {
    id: 'bhuna-chicken-roll',
    name: 'Bhuna Chicken Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 150,
    description:
      'Slow-braised dark roasted bhuna chicken cooked down with browned onions, cumin, and cracked black pepper.',
    image: '/images/food/dishes/bhuna-chicken-roll.jpg',
    isSpicy: true,
  },
  {
    id: 'mutton-seekh-roll',
    name: 'Mutton Seekh Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 180,
    description:
      'Rich royal minced mutton seekh kebab seasoned with 16 Awadhi spices, wrapped in flaky golden paratha.',
    image: '/images/food/dishes/mutton-seekh-roll.jpg',
    isSpicy: true,
  },
  {
    id: 'makhni-chicken-roll',
    name: 'Makhni Chicken Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 150,
    description:
      'Tender roasted chicken draped in velvety buttery makhni sauce rolled in hand-tossed flatbread.',
    image: '/images/food/dishes/makhni-chicken-roll.jpg',
  },
  {
    id: 'chilli-chicken-roll',
    name: 'Chilli Chicken Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 140,
    description:
      'Indo-Chinese wok-tossed spicy chilli chicken with crunchy capsicum and soy-glaze wrapped in paratha.',
    image: '/images/food/dishes/chilli-chicken-roll.jpg',
    isSpicy: true,
  },
  {
    id: 'chicken-kalimirch-roll',
    name: 'Chicken Kalimirch Roll',
    category: 'ROLLS',
    isVeg: false,
    portion: '1 ROLL',
    price: 150,
    description:
      'Crushed Malabar black pepper crusted chicken tikka with creamy herb reduction inside warm layered bread.',
    image: '/images/food/dishes/chicken-kalimirch-roll.jpg',
  },
  {
    id: 'paneer-bhatti-roll',
    name: 'Paneer Bhatti Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 120,
    description:
      'Clay-oven bhatti roasted spiced cottage cheese cubes wrapped with mint dip and crispy greens.',
    image: '/images/food/dishes/paneer-bhatti-roll.jpg',
  },
  {
    id: 'paneer-tikka-roll',
    name: 'Paneer Tikka Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 130,
    description:
      'Charcoal-grilled cottage cheese cubes coated with tandoori mustard marinade, wrapped in hot rumali paratha.',
    image: '/images/food/dishes/paneer-tikka-roll.jpg',
  },
  {
    id: 'paneer-malai-tikka-roll',
    name: 'Paneer Malai Tikka Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 140,
    description:
      'Silken paneer steeped in heavy cream, hung curd, and cardamom, flame-grilled and rolled.',
    image: '/images/food/dishes/paneer-malai-tikka-roll.jpg',
  },
  {
    id: 'paneer-achari-roll',
    name: 'Paneer Achari Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 130,
    description:
      'Paneer tossed in mustard seed, fenugreek, and spicy pickling spices with crunchy bell peppers.',
    image: '/images/food/dishes/paneer-achari-roll.jpg',
  },
  {
    id: 'chaap-afghani-roll',
    name: 'Chaap Afghani Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 120,
    description:
      'Tender soya chaap fillets coated in rich cashew-cream Afghani marination, charcoal roasted and rolled.',
    image: '/images/food/dishes/chaap-afghani-roll.jpg',
  },
  {
    id: 'chaap-achari-roll',
    name: 'Chaap Achari Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 120,
    description:
      'Pickled zest soya chaap charred over charcoal, rolled with laccha pyaaz and spicy mint chutney.',
    image: '/images/food/dishes/chaap-achari-roll.jpg',
  },
  {
    id: 'crispy-chaap-roll',
    name: 'Crispy Chaap Roll',
    category: 'ROLLS',
    isVeg: true,
    portion: '1 ROLL',
    price: 130,
    description:
      'Golden crumb-fried crispy soya chaap sticks with chili-mayo glaze wrapped in freshly cooked paratha.',
    image: '/images/food/dishes/crispy-chaap-roll.jpg',
  },

  // ==================== CATEGORY 2: MOMOS (15) ====================
  {
    id: 'chicken-momos-steamed',
    name: 'Chicken Momos Steamed',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 120,
    halfPrice: 70,
    description:
      'Thin-wrapper delicate dumplings stuffed with juicy minced chicken, ginger, and scallions. Served with fiery red chili chutney.',
    image: '/images/food/dishes/chicken-momos-steamed.jpg',
  },
  {
    id: 'crispy-chicken-momos',
    name: 'Crispy Chicken Momos',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 140,
    halfPrice: 80,
    description:
      'Crunchy panko-crusted deep-fried chicken momos with juicy interior and special peri-peri dust.',
    image: '/images/food/dishes/crispy-chicken-momos.jpg',
  },
  {
    id: 'tandoori-chicken-momos',
    name: 'Tandoori Chicken Momos',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 160,
    halfPrice: 90,
    description:
      'Dumplings marinated in spicy hung curd tikka marinade, skewered and blistered over hot charcoal embers.',
    image: '/images/food/dishes/tandoori-chicken-momos.jpg',
    isSpicy: true,
  },
  {
    id: 'makhni-chicken-momos',
    name: 'Makhni Chicken Momos',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 170,
    description:
      'Fried chicken momos drenched in simmering buttery makhni gravy, finished with kasuri methi.',
    image: '/images/food/dishes/makhni-chicken-momos.jpg',
  },
  {
    id: 'cheesy-chicken-momos',
    name: 'Cheesy Chicken Momos',
    category: 'MOMOS',
    isVeg: false,
    portion: '6 PCS',
    price: 160,
    description:
      'Chicken dumplings topped with molten mozzarella blend and toasted oregano garlic seasoning.',
    image: '/images/food/dishes/cheesy-chicken-momos.jpg',
  },
  {
    id: 'momos-manchurian-chicken',
    name: 'Momos Manchurian Chicken',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 150,
    description:
      'Crispy chicken dumplings tossed in a dark spicy garlic soy Indo-Chinese Manchurian glaze.',
    image: '/images/food/dishes/momos-manchurian-chicken.jpg',
    isSpicy: true,
  },
  {
    id: 'chicken-fire-momos',
    name: 'Chicken Fire Momos',
    category: 'MOMOS',
    isVeg: false,
    portion: '8 PCS',
    price: 150,
    description:
      'Ultra-spicy ghost pepper and hot schezwan braised chicken momos for extreme chili enthusiasts.',
    image: '/images/food/dishes/chicken-fire-momos.jpg',
    isSpicy: true,
  },
  {
    id: 'classic-veg-steamed-momos',
    name: 'Classic Veg Steamed Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 90,
    halfPrice: 50,
    description:
      'Handmade dumplings filled with finely chopped cabbage, carrots, French beans, and scallions.',
    image: '/images/food/dishes/classic-veg-steamed-momos.jpg',
    featuredBadge: 'BESTSELLER',
  },
  {
    id: 'veg-dragon-momos',
    name: 'Veg Dragon Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 120,
    description:
      'Wok-tossed crispy vegetable dumplings tossed with fiery red dragon sauce and roasted sesame seeds.',
    image: '/images/food/dishes/veg-dragon-momos.jpg',
    isSpicy: true,
  },
  {
    id: 'veg-momos-manchurian',
    name: 'Veg Momos Manchurian',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 130,
    description:
      'Crispy veg dumplings immersed in tangy garlic-ginger soy Manchurian sauce with spring onion.',
    image: '/images/food/dishes/veg-momos-manchurian.jpg',
  },
  {
    id: 'veg-tandoori-momos',
    name: 'Veg Tandoori Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 140,
    halfPrice: 80,
    description:
      'Charcoal-grilled veg dumplings coated in smoky tikka masala with mint dip and chaat seasoning.',
    image: '/images/food/dishes/veg-tandoori-momos.jpg',
    isSpicy: true,
  },
  {
    id: 'cheese-corn-momos',
    name: 'Cheese Corn Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '6 PCS',
    price: 140,
    description:
      'Sweet American golden corn kernels folded with melted cheese in a tender steamed pastry.',
    image: '/images/food/dishes/cheese-corn-momos.jpg',
  },
  {
    id: 'paneer-crispy-momos',
    name: 'Paneer Crispy Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 130,
    halfPrice: 75,
    description:
      'Paneer-stuffed dumplings fried to a crunchy golden crust with garlic-mayo dip.',
    image: '/images/food/dishes/paneer-crispy-momos.jpg',
  },
  {
    id: 'paneer-steamed-momos',
    name: 'Paneer Steamed Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 110,
    halfPrice: 65,
    description:
      'Steamed tender dumplings packed with spiced grated cottage cheese and fresh cilantro.',
    image: '/images/food/dishes/paneer-steamed-momos.jpg',
  },
  {
    id: 'tandoori-paneer-momos',
    name: 'Tandoori Paneer Momos',
    category: 'MOMOS',
    isVeg: true,
    portion: '8 PCS',
    price: 150,
    halfPrice: 85,
    description:
      'Paneer dumplings skewered and charred over live coals with rich mustard tandoori marinade.',
    image: '/images/food/dishes/tandoori-paneer-momos.jpg',
    isSpicy: true,
  },

  // ==================== CATEGORY 3: CHINESE (14) ====================
  {
    id: 'chicken-chilli',
    name: 'Chicken Chilli',
    category: 'CHINESE',
    isVeg: false,
    portion: 'FULL PORTION',
    price: 220,
    halfPrice: 130,
    styleOptions: ['Dry', 'Gravy'],
    description:
      'Crispy chicken bites tossed with fresh green chillies, diced onions, bell peppers, and dark soy.',
    image: '/images/food/dishes/chicken-chilli.jpg',
    featuredBadge: 'CHEF SPECIAL',
    isSpicy: true,
  },
  {
    id: 'chicken-manchurian',
    name: 'Chicken Manchurian',
    category: 'CHINESE',
    isVeg: false,
    portion: 'FULL PORTION',
    price: 220,
    halfPrice: 130,
    styleOptions: ['Dry', 'Gravy'],
    description:
      'Minced chicken meatballs cooked with garlic, ginger, green chilies, and tangy Manchurian glaze.',
    image: '/images/food/dishes/chicken-manchurian.jpg',
  },
  {
    id: 'crispy-chicken-wings',
    name: 'Crispy Chicken Wings',
    category: 'CHINESE',
    isVeg: false,
    portion: '6 PCS',
    price: 210,
    description:
      'Batter-fried crispy chicken wings seasoned with oriental salt-and-pepper and sweet garlic chili sauce.',
    image: '/images/food/dishes/crispy-chicken-wings.jpg',
  },
  {
    id: 'lemon-pepper-chicken',
    name: 'Lemon Pepper Chicken',
    category: 'CHINESE',
    isVeg: false,
    portion: 'FULL PORTION',
    price: 240,
    halfPrice: 140,
    description:
      'Wok-seared juicy chicken infused with crushed black pepper, fresh kaffir lime zest, and herb butter.',
    image: '/images/food/dishes/lemon-pepper-chicken.jpg',
  },
  {
    id: 'chicken-lollipop',
    name: 'Chicken Lollipop',
    category: 'CHINESE',
    isVeg: false,
    portion: '6 PCS',
    price: 230,
    halfPrice: 130,
    description:
      'Frenched chicken winglets coated in spicy red batter and fried crisp. Served with hot Schezwan dip.',
    image: '/images/food/dishes/chicken-lollipop.jpg',
    isSpicy: true,
  },
  {
    id: 'drums-of-heaven',
    name: 'Drums of Heaven',
    category: 'CHINESE',
    isVeg: false,
    portion: '6 PCS',
    price: 250,
    halfPrice: 140,
    description:
      'Classic chicken lollipops tossed in a sticky spicy-sweet garlic Schezwan sauce with spring onions.',
    image: '/images/food/dishes/drums-of-heaven.jpg',
    isSpicy: true,
  },
  {
    id: 'fried-chicken-wontons',
    name: 'Fried Chicken Wontons',
    category: 'CHINESE',
    isVeg: false,
    portion: '8 PCS',
    price: 190,
    description:
      'Golden fried crispy wonton pockets filled with seasoned minced chicken, served with sweet plum dip.',
    image: '/images/food/dishes/fried-chicken-wontons.jpg',
  },
  {
    id: 'paneer-chilli',
    name: 'Paneer Chilli',
    category: 'CHINESE',
    isVeg: true,
    portion: 'FULL PORTION',
    price: 190,
    halfPrice: 110,
    styleOptions: ['Dry', 'Gravy'],
    description:
      'Crispy cottage cheese cubes tossed with crisp bell peppers, onions, green chilies, and rich soy sauce.',
    image: '/images/food/dishes/paneer-chilli.jpg',
    isSpicy: true,
  },
  {
    id: 'veg-manchurian',
    name: 'Veg Manchurian',
    category: 'CHINESE',
    isVeg: true,
    portion: 'FULL PORTION',
    price: 170,
    halfPrice: 100,
    styleOptions: ['Dry', 'Gravy'],
    description:
      'Golden vegetable dumplings tossed in garlic, ginger, celery, and savory Manchurian soy sauce.',
    image: '/images/food/dishes/veg-manchurian.jpg',
  },
  {
    id: 'paneer-manchurian',
    name: 'Paneer Manchurian',
    category: 'CHINESE',
    isVeg: true,
    portion: 'FULL PORTION',
    price: 190,
    halfPrice: 110,
    styleOptions: ['Dry', 'Gravy'],
    description:
      'Fresh paneer cubes fried and tossed in classic tangy Manchurian gravy with scallions.',
    image: '/images/food/dishes/paneer-manchurian.jpg',
  },
  {
    id: 'honey-chilli-potato',
    name: 'Honey Chilli Potato',
    category: 'CHINESE',
    isVeg: true,
    portion: '1 PLATE',
    price: 140,
    description:
      'Crispy fried potato fingers glazed in wild honey, red chili paste, and toasted sesame seeds.',
    image: '/images/food/dishes/honey-chilli-potato.jpg',
    isSpicy: true,
  },
  {
    id: 'veg-cigar-rolls',
    name: 'Veg Cigar Rolls',
    category: 'CHINESE',
    isVeg: true,
    portion: '6 PCS',
    price: 150,
    description:
      'Golden fried slender spring rolls packed with seasoned cabbage, carrots, and sweet chili dip.',
    image: '/images/food/dishes/veg-cigar-rolls.jpg',
  },
  {
    id: 'paneer-cigar-rolls',
    name: 'Paneer Cigar Rolls',
    category: 'CHINESE',
    isVeg: true,
    portion: '6 PCS',
    price: 170,
    description:
      'Crispy cigar rolls filled with grated cottage cheese, mild green chilies, and melted cheese.',
    image: '/images/food/dishes/paneer-cigar-rolls.jpg',
  },
  {
    id: 'crispy-corn',
    name: 'Crispy Corn',
    category: 'CHINESE',
    isVeg: true,
    portion: '1 BOWL',
    price: 150,
    styleOptions: ['Sweet', 'Pepper'],
    description:
      'Wok-fried crunchy sweet corn kernels tossed with fresh green chillies and roasted spice seasoning.',
    image: '/images/food/dishes/crispy-corn.jpg',
  },

  // ==================== CATEGORY 4: RICE & NOODLES (11) ====================
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: false,
    portion: '1 BOWL',
    price: 180,
    halfPrice: 110,
    description:
      'Aromatic long grain basmati wok-tossed on high flame with diced chicken, scrambled eggs, and scallions.',
    image: '/images/food/dishes/chicken-fried-rice.jpg',
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: false,
    portion: '1 BOWL',
    price: 150,
    halfPrice: 90,
    description:
      'Classic wok-tossed rice with fluffy scrambled farm eggs, spring onions, and light soy sauce.',
    image: '/images/food/dishes/egg-fried-rice.jpg',
  },
  {
    id: 'chicken-chowmein',
    name: 'Chicken Chowmein',
    category: 'RICE & NOODLES',
    isVeg: false,
    portion: '1 PLATE',
    price: 170,
    halfPrice: 100,
    description:
      'Handmade stir-fried noodles tossed with spiced chicken shreds, crunchy cabbage, and dark soy chili sauce.',
    image: '/images/food/dishes/chicken-chowmein.jpg',
  },
  {
    id: 'egg-chowmein',
    name: 'Egg Chowmein',
    category: 'RICE & NOODLES',
    isVeg: false,
    portion: '1 PLATE',
    price: 140,
    halfPrice: 85,
    description:
      'Wok-tossed noodles with golden scrambled egg, julienned carrots, capsicum, and oriental seasoning.',
    image: '/images/food/dishes/egg-chowmein.jpg',
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 BOWL',
    price: 140,
    halfPrice: 85,
    description:
      'Fragrant basmati rice tossed with fresh carrots, beans, peas, sweet corn, and toasted garlic.',
    image: '/images/food/dishes/veg-fried-rice.jpg',
  },
  {
    id: 'paneer-mushroom-fried-rice',
    name: 'Paneer / Mushroom Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 BOWL',
    price: 170,
    halfPrice: 105,
    description:
      'Wok-tossed basmati rice with pan-seared paneer cubes and earthy button mushrooms.',
    image: '/images/food/dishes/paneer-mushroom-fried-rice.jpg',
  },
  {
    id: 'veg-noodles',
    name: 'Veg Noodles',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 PLATE',
    price: 130,
    halfPrice: 80,
    description:
      'Classic street-style stir fried noodles with crunchy shredded vegetables and aromatic seasonings.',
    image: '/images/food/dishes/veg-noodles.jpg',
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 PLATE',
    price: 150,
    halfPrice: 90,
    description:
      'Authentic Chinese Hakka style noodles tossed with cabbage, bell peppers, celery, and light soy.',
    image: '/images/food/dishes/hakka-noodles.jpg',
    featuredBadge: 'CRAVE FAVOURITE',
  },
  {
    id: 'schezwan-veg-fried-rice',
    name: 'Schezwan Veg Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 BOWL',
    price: 160,
    halfPrice: 95,
    description:
      'Spicy wok-fried rice tossed in homemade fiery Schezwan pepper sauce with fresh vegetables.',
    image: '/images/food/dishes/schezwan-veg-fried-rice.jpg',
    isSpicy: true,
  },
  {
    id: 'soya-chaap-fried-rice',
    name: 'Soya Chaap Fried Rice',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 BOWL',
    price: 160,
    halfPrice: 95,
    description:
      'Fragrant wok-tossed rice packed with marinated roasted soya chaap pieces and fresh herbs.',
    image: '/images/food/dishes/soya-chaap-fried-rice.jpg',
  },
  {
    id: 'veggie-steamed-rice',
    name: 'Veggie Steamed Rice',
    category: 'RICE & NOODLES',
    isVeg: true,
    portion: '1 BOWL',
    price: 120,
    halfPrice: 70,
    description:
      'Fluffy aromatic long-grain steamed basmati tossed lightly with steamed garden vegetables.',
    image: '/images/food/dishes/veggie-steamed-rice.jpg',
  },
];

export const FEATURED_FAVOURITE_IDS = [
  'chicken-kathi-roll',
  'classic-veg-steamed-momos',
  'chicken-chilli',
  'hakka-noodles',
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'combo-roll-momos',
    title: 'Chicken Kathi Roll + Steamed Momos Combo',
    subtitle: 'THE ULTIMATE STREET DUO',
    badge: 'VERIFIED BESTSELLER',
    serves: 'SERVES 1–2',
    scheduleTag: 'Mondays & Thursdays Special (₹199)',
    price: 199,
    originalPrice: 240,
    description:
      'Signature flaky Chicken Kathi Roll paired with hot steamed chicken dumplings and spicy red garlic dip. Freshly rolled and steamed to order.',
    image: '/images/food/originals/hero-roll.jpg',
    isVeg: false,
  },
  {
    id: 'combo-paneer-momos',
    title: 'Paneer Tikka Roll + Classic Veg Steamed Momos',
    subtitle: 'LUCKNOW VEG STREET CLASSIC',
    badge: 'VEG DELIGHT',
    serves: 'SERVES 1–2',
    scheduleTag: 'Everyday Kitchen Special',
    price: 189,
    originalPrice: 220,
    description:
      'Charcoal-charred soft Paneer Tikka wrapped in tawa layered paratha alongside delicately folded steamed vegetable dumplings.',
    image: '/images/food/originals/paneer-roll.jpg',
    isVeg: true,
  },
  {
    id: 'combo-chilli-hakka',
    title: 'Chicken Chilli (Dry) + Hakka Noodles',
    subtitle: 'WOK MASTER STREET PAIR',
    badge: 'HIGH HEAT FAVOURITE',
    serves: 'SERVES 2',
    scheduleTag: 'Weekend Wok Special',
    price: 320,
    originalPrice: 370,
    description:
      'Glazed fiery red Chicken Chilli tossed with crunchy peppers, coupled with a full steaming bowl of wok-tossed Hakka noodles.',
    image: '/images/food/originals/hero-chinese.jpg',
    isVeg: false,
  },
  {
    id: 'combo-manchurian-rice',
    title: 'Veg Manchurian + Veg Fried Rice',
    subtitle: 'STREET WOK INDULGENCE',
    badge: 'CLASSIC COMFORT',
    serves: 'SERVES 1–2',
    scheduleTag: 'Daily Lunch & Dinner Box',
    price: 270,
    originalPrice: 310,
    description:
      'Crisp vegetable dumplings in rich dark soy garlic glaze paired with aromatic wok-tossed basmati fried rice.',
    image: '/images/food/originals/fried-rice.jpg',
    isVeg: true,
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  hindi: string;
  category: CategoryId;
  image: string;
  span: 'tall' | 'wide' | 'square';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Charcoal Chicken Kathi Roll',
    caption: 'Flaky hand-tossed paratha, smoky tikka & teekhi mint chutney!',
    hindi: 'तवा काठी रोल',
    category: 'ROLLS',
    image: '/images/food/dishes/chicken-kathi-roll.jpg',
    span: 'tall',
  },
  {
    id: 'gal-2',
    title: 'Bamboo Steamed Momos',
    caption: 'Thin wrapper, juicy filling, aur red chilli chutney ka dhamaka.',
    hindi: 'गरमा गरम मोमोज़',
    category: 'MOMOS',
    image: '/images/food/dishes/classic-veg-steamed-momos.jpg',
    span: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Drums of Heaven',
    caption: 'Crispy lollipops glazed in sticky garlic Schezwan sauce.',
    hindi: 'फुल ऑन क्रंच',
    category: 'CHINESE',
    image: '/images/food/dishes/drums-of-heaven.jpg',
    span: 'square',
  },
  {
    id: 'gal-4',
    title: 'Tandoori Charcoal Momos',
    caption: 'Live embers pe blistered, smoky tikka marinade ke saath!',
    hindi: 'तंदूरी तड़का',
    category: 'MOMOS',
    image: '/images/food/dishes/tandoori-chicken-momos.jpg',
    span: 'square',
  },
  {
    id: 'gal-5',
    title: 'Kolkata-Style Hakka Noodles',
    caption: 'Roaring iron wok se seedha garma-garam plate mein.',
    hindi: 'देसी हक्का नूडल्स',
    category: 'RICE & NOODLES',
    image: '/images/food/dishes/hakka-noodles.jpg',
    span: 'tall',
  },
  {
    id: 'gal-6',
    title: 'Paneer Bhatti & Tikka Rolls',
    caption: 'Soft paneer, roasted bhatti spices, aur crisp laccha pyaaz.',
    hindi: 'पनीर टिक्का रोल',
    category: 'ROLLS',
    image: '/images/food/dishes/paneer-bhatti-roll.jpg',
    span: 'square',
  },
  {
    id: 'gal-7',
    title: 'Honey Chilli Potato',
    caption: 'Wild honey, toasted sesame seeds aur extra crispy potato crunch.',
    hindi: 'हनी चिली पोटैटो',
    category: 'CHINESE',
    image: '/images/food/dishes/honey-chilli-potato.jpg',
    span: 'wide',
  },
  {
    id: 'gal-8',
    title: 'Schezwan Wok Fried Rice',
    caption: 'Aromatic basmati rice tossed with fiery homemade Schezwan.',
    hindi: 'शेज़वान फ्राइड राइस',
    category: 'RICE & NOODLES',
    image: '/images/food/dishes/schezwan-veg-fried-rice.jpg',
    span: 'square',
  },
];
