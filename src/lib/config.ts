export interface MenuItem {
  name: string;
  nameEn?: string;
  desc: string;
  descEn?: string;
  price: string;
  category: string;
  emoji: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface BusinessHour {
  day: string;
  dayEn?: string;
  hours: string;
  hoursEn?: string;
  isHoliday?: boolean;
}

const DEMO_MENU: MenuItem[] = [
  {
    name: '\uC544\uBA54\uB9AC\uCE74\uB178',
    nameEn: 'Americano',
    desc: '\uC5D0\uD2F0\uC624\uD53C\uC544 \uC608\uAC00\uCCB4\uD504 \uC2F1\uAE00 \uC624\uB9AC\uC9C4, \uD654\uC0AC\uD55C \uACFC\uC77C \uC0B0\uBBF8',
    descEn: 'Ethiopia Yirgacheffe single origin, bright fruity acidity',
    price: '\u20A94,500',
    category: '\uCEE4\uD53C',
    emoji: '\u2615',
  },
  {
    name: '\uCE74\uD398\uB77C\uB5BC',
    nameEn: 'Cafe Latte',
    desc: '\uC2A4\uD300 \uBC00\uD06C\uC640 \uC5D0\uC2A4\uD504\uB808\uC18C\uC758 \uC644\uBCF5\uD55C \uADE0\uD615',
    descEn: 'Perfect balance of steamed milk and espresso',
    price: '\u20A95,000',
    category: '\uCEE4\uD53C',
    emoji: '\u2615',
  },
  {
    name: '\uD50C\uB7AB \uD654\uC774\uD2B8',
    nameEn: 'Flat White',
    desc: '\uB9AC\uC2A4\uD2B8\uB808\uD1A0 \uB354\uBE14\uC0F7 + \uB9C8\uC774\uD06C\uB85C\uD3FC, \uC9C4\uD55C \uCEE4\uD53C \uD48D\uBBF8',
    descEn: 'Ristretto double shot + microfoam, intense coffee flavour',
    price: '\u20A95,800',
    category: '\uCEE4\uD53C',
    emoji: '\u2615',
    isPopular: true,
  },
  {
    name: '\uB2F9\uADFC \uCF00\uC774\uD06C',
    nameEn: 'Carrot Cake',
    desc: '\uD06C\uB9BC\uCE58\uC988 \uD504\uB85C\uC2A4\uD305, \uCD09\uCD09\uD55C \uB2F9\uADFC \uCF00\uC774\uD06C 1\uC870\uAC01',
    descEn: 'Cream cheese frosting, moist carrot cake slice',
    price: '\u20A96,500',
    category: '\uB514\uC800\uD2B8',
    emoji: '\uD83C\uDF70',
    isPopular: true,
  },
  {
    name: '\uD2F0\uB77C\uBBF8\uC218',
    nameEn: 'Tiramisu',
    desc: '\uB9C8\uC2A4\uCE74\uD3EC\uB124 \uD06C\uB9BC, \uC774\uD0C8\uB9AC\uC544 \uB808\uC2DC\uD53C \uC815\uD1B5 \uD2F0\uB77C\uBBF8\uC218',
    descEn: 'Mascarpone cream, authentic Italian recipe tiramisu',
    price: '\u20A97,000',
    category: '\uB514\uC800\uD2B8',
    emoji: '\uD83C\uDF70',
    isNew: true,
  },
  {
    name: '\uB9D0\uCC28 \uB77C\uB5BC',
    nameEn: 'Matcha Latte',
    desc: '\uAD50\uD1A0 \uC6B0\uC9C0 \uB9D0\uCC28 1\uB4F1\uAE09, \uBD80\uB4DC\uB7EC\uC6B4 \uBC00\uD06C\uD3FC',
    descEn: 'Kyoto Uji matcha grade 1, smooth milk foam',
    price: '\u20A96,000',
    category: '\uB17C\uCEE4\uD53C',
    emoji: '\uD83C\uDF75',
  },
];

const DEMO_HOURS: BusinessHour[] = [
  { day: '\uC6D4\uC694\uC77C', dayEn: 'Monday', hours: '09:00 - 21:00', hoursEn: '09:00 - 21:00' },
  { day: '\uD654\uC694\uC77C', dayEn: 'Tuesday', hours: '09:00 - 21:00', hoursEn: '09:00 - 21:00' },
  { day: '\uC218\uC694\uC77C', dayEn: 'Wednesday', hours: '09:00 - 21:00', hoursEn: '09:00 - 21:00' },
  { day: '\uBAA9\uC694\uC77C', dayEn: 'Thursday', hours: '09:00 - 21:00', hoursEn: '09:00 - 21:00' },
  { day: '\uAE08\uC694\uC77C', dayEn: 'Friday', hours: '09:00 - 21:00', hoursEn: '09:00 - 21:00' },
  { day: '\uD1A0\uC694\uC77C', dayEn: 'Saturday', hours: '10:00 - 22:00', hoursEn: '10:00 - 22:00' },
  { day: '\uC77C\uC694\uC77C', dayEn: 'Sunday', hours: '\uD734\uBB34', isHoliday: true },
];

function parseJSON<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || '\uC628\uAE30 \uCE74\uD398',
  nameEn: process.env.NEXT_PUBLIC_SITE_NAME_EN || 'Ongi Cafe',
  description:
    process.env.NEXT_PUBLIC_DESCRIPTION ||
    '\uC815\uC131\uC744 \uB2F4\uC740 \uD55C \uC794\uC758 \uB530\uB73B\uD568',
  descriptionEn:
    process.env.NEXT_PUBLIC_DESCRIPTION_EN ||
    'A warm cup of sincerity in every sip.',
  phone: process.env.NEXT_PUBLIC_PHONE || '02-334-5870',
  address: process.env.NEXT_PUBLIC_ADDRESS || '\uC11C\uC6B8 \uB9C8\uD3EC\uAD6C \uC5F0\uB0A8\uB3D9 239-10',
  addressEn: process.env.NEXT_PUBLIC_ADDRESS_EN || '239-10, Yeonnam-dong, Mapo-gu, Seoul',
  kakaoMapId: process.env.NEXT_PUBLIC_KAKAO_MAP_ID || '',
  menuItems: parseJSON<MenuItem[]>(process.env.NEXT_PUBLIC_MENU_ITEMS, DEMO_MENU),
  businessHours: parseJSON<BusinessHour[]>(process.env.NEXT_PUBLIC_BUSINESS_HOURS, DEMO_HOURS),
  galleryImages: parseJSON<string[]>(process.env.NEXT_PUBLIC_GALLERY_IMAGES, []),
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  naverBlogUrl: process.env.NEXT_PUBLIC_NAVER_BLOG_URL || '',
  kakaoChannelUrl: process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL || '',
  primaryColor: process.env.NEXT_PUBLIC_PRIMARY_COLOR || '#92400e',
  fontFamily: process.env.NEXT_PUBLIC_FONT_FAMILY || 'Pretendard',
  gaId: process.env.NEXT_PUBLIC_GA_ID || null,
};

export type SiteConfig = typeof siteConfig;
