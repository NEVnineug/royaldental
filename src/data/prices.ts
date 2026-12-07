/**
 * Full price list. Collected from every page of the old site (it was scattered across
 * 10+ pages and partly contradictory). Edit in one place — service pages and the
 * price page both read from here when they reference an `id`.
 */
export type PriceItem = {
  id: string;
  name: string;
  details?: string;
  price: string;
  from?: boolean;
  /** Link to the service page that explains the procedure */
  href?: string;
  popular?: boolean;
};

export type PriceGroup = { id: string; title: string; icon: string; items: PriceItem[] };

export const priceGroups: PriceGroup[] = [
  {
    id: 'consult',
    title: 'Консультація та діагностика',
    icon: 'stethoscope',
    items: [
      {
        id: 'online',
        name: 'Онлайн-консультація лікаря',
        details: 'Телефоном, Zoom, Viber або Telegram',
        price: 'Безкоштовно',
        popular: true,
      },
      {
        id: 'consult',
        name: 'Консультація стоматолога + фотопротокол',
        details: 'Кошторис і детальний план лікування',
        price: '500 грн',
        from: true,
      },
      {
        id: 'consult-full',
        name: 'Розширена цифрова консультація',
        details:
          'Кошторис, детальний план лікування, фото- та відеопротокол, 3D-сканування зубів і обличчя, презентація Smile Cloud',
        price: '1 000 грн',
        from: true,
        popular: true,
      },
      {
        id: 'ortho-consult',
        name: 'Консультація ортодонта',
        details: 'Огляд і детальний план лікування',
        price: '800 грн',
        href: '/vyrivnyuvannya-zubiv/',
      },
    ],
  },
  {
    id: 'hygiene',
    title: 'Гігієна та відбілювання',
    icon: 'sparkle',
    items: [
      {
        id: 'hygiene',
        name: 'Професійна гігієна порожнини рота',
        details: 'Ультразвук + Air Flow, полірування',
        price: '2 000 грн',
        href: '/profesijna-gigiyena/',
        popular: true,
      },
      {
        id: 'whitening',
        name: 'Відбілювання Beyond Polus Advanced',
        details: 'Включно з професійною гігієною обох щелеп',
        price: '8 000 грн',
        href: '/vidbilennya/',
      },
    ],
  },
  {
    id: 'therapy',
    title: 'Лікування карієсу та реставрації',
    icon: 'tooth',
    items: [
      {
        id: 'caries',
        name: 'Лікування карієсу + фотополімерна реставрація',
        price: '1 800 грн',
        from: true,
        href: '/likuvannya-zubiv/',
      },
      { id: 'resto-1', name: 'Фотополімерна реставрація — одна поверхня', price: '2 000 грн', href: '/likuvannya-zubiv/' },
      { id: 'resto-2', name: 'Фотополімерна реставрація — дві поверхні', price: '2 500 грн', href: '/likuvannya-zubiv/' },
      { id: 'deep-1', name: 'Глибокий карієс, реставрація однієї поверхні', price: '3 000 грн', href: '/likuvannya-zubiv/' },
      { id: 'deep-2', name: 'Глибокий карієс, реставрація двох поверхонь', price: '3 500 грн', href: '/likuvannya-zubiv/' },
      { id: 'deep-3', name: 'Глибокий карієс, реставрація трьох поверхонь', price: '4 000 грн', href: '/likuvannya-zubiv/' },
      { id: 'art-resto', name: 'Художня реставрація', price: '5 000 грн', href: '/hudozhnya-restavratsiya/' },
    ],
  },
  {
    id: 'endo',
    title: 'Лікування каналів під мікроскопом',
    icon: 'microscope',
    items: [
      { id: 'endo-1', name: 'Ендодонтичне лікування одноканального зуба', price: '5 000 грн', href: '/likuvannya-zubiv-pid-mikroskopom/' },
      { id: 'endo-2', name: 'Ендодонтичне лікування двоканального зуба', price: '7 000 грн', href: '/likuvannya-zubiv-pid-mikroskopom/' },
      { id: 'endo-3', name: 'Ендодонтичне лікування зуба з трьома і більше каналами', price: '10 000 грн', href: '/likuvannya-zubiv-pid-mikroskopom/' },
    ],
  },
  {
    id: 'aesthetic',
    title: 'Вініри та коронки',
    icon: 'diamond',
    items: [
      {
        id: 'veneers',
        name: 'Керамічний вінір',
        details: 'Виготовлення у власній цифровій лабораторії',
        price: '450 €',
        from: true,
        href: '/estetic/',
        popular: true,
      },
      { id: 'crown', name: 'Цифрова безметалева коронка', details: 'Emax або діоксид цирконію', price: '200 €', from: true, href: '/koronky-lviv/' },
    ],
  },
  {
    id: 'implants',
    title: 'Імплантація',
    icon: 'implant',
    items: [
      { id: 'implant', name: 'Імплантація зуба', price: '450 €', from: true, href: '/zubna-implantatsiya/' },
      {
        id: 'megagen',
        name: 'Імплант Megagen (Корея) + коронка з діоксиду цирконію',
        details: 'Під ключ',
        price: '950 €',
        href: '/zubna-implantatsiya/',
        popular: true,
      },
      {
        id: 'straumann',
        name: 'Імплант Straumann (Швейцарія) + коронка з діоксиду цирконію',
        details: 'Під ключ',
        price: '1 300 €',
        href: '/zubna-implantatsiya/',
      },
    ],
  },
  {
    id: 'surgery',
    title: 'Хірургія',
    icon: 'scalpel',
    items: [
      { id: 'extraction', name: 'Видалення зуба', price: '3 000 грн', href: '/vydalennya-zuba-lviv/' },
      { id: 'extraction-atyp', name: 'Атипове видалення зуба', details: 'Зуби мудрості, ретиновані та дистоповані зуби', price: '5 000 грн', from: true, href: '/vydalennya-zuba-lviv/' },
      { id: 'augmentation', name: 'Аугментація (нарощування кісткової тканини)', price: '5 000 грн', href: '/hirurgiya/' },
    ],
  },
  {
    id: 'ortho',
    title: 'Ортодонтія',
    icon: 'braces',
    items: [
      { id: 'braces-fix', name: 'Фіксація брекет-системи, одна щелепа', price: '500 €', from: true, href: '/vyrivnyuvannya-zubiv/brekety/' },
      { id: 'braces-metal', name: 'Металеві брекети, дві щелепи', price: '1 000 €', href: '/vyrivnyuvannya-zubiv/brekety/' },
      { id: 'braces-metal-sl', name: 'Металеві самолігатурні брекети, дві щелепи', price: '1 600 €', href: '/vyrivnyuvannya-zubiv/brekety/' },
      { id: 'braces-ceramic', name: 'Керамічні брекети, дві щелепи', price: '1 800 €', href: '/vyrivnyuvannya-zubiv/brekety/' },
      { id: 'braces-ceramic-sl', name: 'Керамічні самолігатурні брекети, дві щелепи', price: '2 500 €', href: '/vyrivnyuvannya-zubiv/brekety/' },
      { id: 'aligners-plan', name: 'Проєкт лікування елайнерами', price: '2 000 €', href: '/vyrivnyuvannya-zubiv/elajnery/' },
    ],
  },
];

export const allPrices = priceGroups.flatMap((g) => g.items);

export function getPrices(ids: string[]): PriceItem[] {
  return ids.map((id) => {
    const p = allPrices.find((x) => x.id === id);
    if (!p) throw new Error(`Unknown price id: ${id}`);
    return p;
  });
}

export const priceDisclaimer =
  'Ціни орієнтовні. Остаточну вартість лікар узгоджує з вами після консультації та діагностики — до початку лікування, без прихованих доплат.';
