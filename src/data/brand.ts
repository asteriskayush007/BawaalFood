export interface BusinessHours {
  days: string;
  hours: string;
  note: string;
}

export interface BrandPillar {
  id: string;
  title: string;
  hindi: string;
  description: string;
}

export interface BrandMetric {
  value: string;
  label: string;
  detail: string;
}

export const BRAND = {
  name: 'BAWAAAL FOOD',
  shortName: 'BAWAAAL',
  hindiName: 'बवाल फूड',
  primaryTagline: 'Khane Mein Bawaal, Taste Mein Kamaal!',
  heroHeadlineTop: 'SWAD KA SCENE HAI,',
  heroHeadlineBottom: 'TOH BAWAAAL HAI!',
  heroSupport:
    'Desi cravings ho ya kuch chatpata khane ka mood, Bawaal Food pe milega full-on flavour ka dhamaka!',
  secondaryExpressions: [
    'Bhookh Lagi? Bawaal Karo!',
    'Mood Kaisa Bhi Ho, Food Bawaal Hona Chahiye!',
    'Ek Bite Aur, Phir Ek Aur!',
    'Desi Swad, Full On Bawaal!',
    'Swad Aisa, Jo Dil Jeet Le!',
    'Desi Cravings Ka Permanent Solution.',
    'Fresh Banao, Garma Garam Khilao!',
  ],
  location: {
    address:
      'Power House Chauraha, opposite Shakuntalam Hotel, Sector G, LDA Colony, Lucknow, Uttar Pradesh 226012',
    shortAddress: 'Power House Chauraha, Opp. Shakuntalam Hotel, Sector G, LDA Colony, Lucknow',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    postalCode: '226012',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Power+House+Chauraha+opposite+Shakuntalam+Hotel+Sector+G+LDA+Colony+Lucknow',
    embedMapUrl:
      'https://maps.google.com/maps?q=Power+House+Chauraha+opposite+Shakuntalam+Hotel+Sector+G+LDA+Colony+Lucknow+226012&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    phoneDisplay: '+91 99191 21513',
    phoneHref: 'tel:+919919121513',
    whatsappNumber: '919919121513',
    whatsappUrl: 'https://wa.me/919919121513',
  },
  hours: {
    days: 'Mon - Sun',
    hours: '6:00 AM - 11:30 PM',
    note: 'Open all 7 days for dine-in, takeaway, and delivery across Lucknow.',
  } satisfies BusinessHours,
  ordering: {
    packagingFeeLabel: 'FREE',
    deliveryNote:
      'Authentic kitchen prices with zero hidden markup. Final delivery fee confirmed for your Lucknow address on WhatsApp checkout.',
    paymentMethods: ['Cash on Delivery', 'UPI / QR on Delivery'] as const,
  },
  about: {
    sectionTitle: 'Apna Food, Apna Andaaz!',
    hindiSubtitle: 'हमारा किचन, हमारी कहानी',
    leadQuote:
      'Hum sirf khana nahi banate, hum banate hain har bite mein ek alag hi bawaal!',
    paragraphs: [
      'Born in the culinary heart of Lucknow at LDA Colony (Power House Chauraha, opposite Shakuntalam Hotel), Bawaal Food brings together hand-rolled flaky kathi parathas, bamboo-steamed momos, and roaring high-flame Indo-Chinese woks.',
      'Every spice blend is roasted on cast-iron and hand-ground in-house. Flaky parathas are tossed fresh on hot iron tawas, momos are hand-folded and steamed to order, and woks sear fresh garlic, chillies, farm-fresh poultry, and dairy paneer to golden perfection.',
      'No shortcuts, no synthetic additives, and zero artificial colouring—sirf taaza ingredients, desi masale, aur garma-garam swad from 6:00 AM until 11:30 PM every single day.',
    ],
  },
  pillars: [
    {
      id: 'spices',
      title: 'In-House Roasted Spices',
      hindi: 'देसी मसाले',
      description:
        'Whole spices dry-roasted on hot cast-iron and hand-ground daily to lock in bold Lucknowi aroma.',
    },
    {
      id: 'parathas',
      title: 'Hand-Tossed Parathas',
      hindi: 'गरमा गरम तवा',
      description:
        'Multi-layered flaky tawa parathas tossed to golden crunch for every single kathi roll.',
    },
    {
      id: 'pure',
      title: 'Zero Synthetic Additives',
      hindi: 'शुद्धता की गारंटी',
      description:
        'Pure ingredients, farm-fresh poultry, real dairy paneer, and natural chillies—never artificial colours.',
    },
    {
      id: 'wok',
      title: 'Steamed & Wok-Fired Fresh',
      hindi: 'ताज़ा और क्रिस्पी',
      description:
        'Momos straight out of bamboo steamers and Chinese starters seared on roaring iron woks to order.',
    },
  ] satisfies BrandPillar[],
  metrics: [
    {
      value: '57',
      label: 'Signature Dishes',
      detail: 'Across 4 street-food corridors',
    },
    {
      value: '4',
      label: 'Master Categories',
      detail: 'Rolls, Momos, Chinese, Rice & Noodles',
    },
    {
      value: '1,200+',
      label: 'Daily Flavour Lovers',
      detail: 'Served fresh in Lucknow',
    },
    {
      value: '6 AM – 11:30 PM',
      label: 'Kitchen Hours',
      detail: 'Open all 7 days a week',
    },
  ] satisfies BrandMetric[],
};
