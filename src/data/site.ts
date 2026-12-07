/**
 * Global clinic data. Edit here — everything on the site reads from this file.
 */
export const site = {
  name: 'Royal Dental',
  tagline: 'Digital Clinic',
  legalName: 'Стоматологічна клініка Royal Dental',
  url: 'https://www.royaldental.com.ua',
  city: 'Львів',
  address: {
    street: 'вул. Героїв Крут, 11Б',
    district: 'Сихів',
    city: 'Львів',
    postalCode: '79000',
    country: 'UA',
    full: 'Львів, вул. Героїв Крут, 11Б',
  },
  geo: { lat: 49.815024, lng: 24.039947 },
  phones: [
    { display: '(096) 313 67 88', href: 'tel:+380963136788', intl: '+380963136788' },
    { display: '(063) 252 21 13', href: 'tel:+380632522113', intl: '+380632522113' },
  ],
  email: 'RoyalDentalCentr@gmail.com',
  /**
   * Working hours were not published on the old site.
   * Fill in, e.g. [{ days: 'Пн–Пт', time: '09:00–20:00' }, { days: 'Сб', time: '10:00–16:00' }]
   * and they will appear in the header, footer, contacts page and structured data.
   */
  hours: [] as { days: string; time: string }[],
  license: 'Ліцензія МОЗ України № 09/0706-М від 07.06.2017',
  socials: {
    instagram: 'https://www.instagram.com/royaldentaldigitalclinic/',
    facebook: 'https://www.facebook.com/royal.dental.10',
    youtube: 'https://www.youtube.com/channel/UC6B12t42zicZYRMKRfHBJ5A',
  },
  maps: {
    directions: 'https://www.google.com/maps/dir/?api=1&destination=49.815024,24.039947',
    place: 'https://www.google.com/maps/search/?api=1&query=Royal+Dental+%D0%93%D0%B5%D1%80%D0%BE%D1%97%D0%B2+%D0%9A%D1%80%D1%83%D1%82+11%D0%B1+%D0%9B%D1%8C%D0%B2%D1%96%D0%B2',
    embed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2574.4597288539285!2d24.03994721601811!3d49.815024079392735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473ae7fbcd4a543d%3A0x2920d9ffef6346!2z0LLRg9C70LjRhtGPINCT0LXRgNC-0ZfQsiDQmtGA0YPRgiwgMTHQkSwg0JvRjNCy0ZbQsiwg0JvRjNCy0ZbQstGB0YzQutCwINC-0LHQu9Cw0YHRgtGMLCA3OTAwMA!5e0!3m2!1suk!2sua!4v1543908629684&hl=uk',
  },
  /**
   * Where booking forms are sent (POST, JSON body). Works with Formspree, Getform,
   * a Telegram-bot webhook, n8n/Make, or your own endpoint.
   * Leave empty to fall back to opening the visitor's e-mail app with a pre-filled request.
   */
  formEndpoint: '',
};

export type NavLink = { label: string; href: string; children?: NavLink[] };

export const categories = {
  aesthetic: {
    title: 'Естетична стоматологія',
    short: 'Естетика',
    href: '/estetychna-stomatologiya/',
    text: 'Вініри, коронки, відбілювання та художня реставрація за цифровим протоколом.',
  },
  ortho: {
    title: 'Ортодонтія',
    short: 'Ортодонтія',
    href: '/vyrivnyuvannya-zubiv/',
    text: 'Вирівнювання зубів брекетами та елайнерами для дітей і дорослих.',
  },
  surgery: {
    title: 'Хірургія та імплантація',
    short: 'Хірургія',
    href: '/hirurgiya/',
    text: 'Імплантація Straumann і Megagen, протезування, атравматичне видалення.',
  },
  therapy: {
    title: 'Лікування та профілактика',
    short: 'Лікування',
    href: '/likuvannya-zubiv/',
    text: 'Лікування карієсу й каналів під мікроскопом, гігієна, дитяча стоматологія.',
  },
} as const;

export type CategoryKey = keyof typeof categories;

export const mainNav: NavLink[] = [
  { label: 'Послуги', href: '/poslugy/' },
  { label: 'Ціни', href: '/price/' },
  { label: 'Наші роботи', href: '/nashi-roboty/' },
  {
    label: 'Про клініку',
    href: '/pro-kliniku/',
    children: [
      { label: 'Про клініку', href: '/pro-kliniku/' },
      { label: 'Відгуки', href: '/vidguky/' },
      { label: 'До / після', href: '/galereya/' },
      { label: 'Відео', href: '/videogalereya/' },
      { label: 'Блог', href: '/blog/' },
      { label: 'Курси для лікарів', href: '/kursy/' },
    ],
  },
  { label: 'Контакти', href: '/kontakty/' },
];
