import { StatisticItem, NavItem } from '../types';

export const INITIAL_STATS: StatisticItem[] = [
  {
    id: 'stat-emp',
    value: '127+',
    label_ku: 'کارمەند',
    label_en: 'Employees',
    sublabel_ku: 'زۆربەی کارمەندانمان گەنجن',
    sublabel_en: 'Youth talent & dynamic workforce',
    icon: 'users',
    order_index: 1,
  },
  {
    id: 'stat-div',
    value: '8',
    label_ku: 'بەش',
    label_en: 'Divisions',
    sublabel_ku: 'گرووپی كۆمپانیاكان',
    sublabel_en: 'Autonomous enterprise companies',
    icon: 'briefcase',
    order_index: 2,
  },
  {
    id: 'stat-board',
    value: '10',
    label_ku: 'ئەندام',
    label_en: 'Members',
    sublabel_ku: 'دەستەی بەڕێوەبردن',
    sublabel_en: 'Executive Board of Directors',
    icon: 'award',
    order_index: 3,
  },
  {
    id: 'stat-excellence',
    value: 'سەرکەوتن',
    label_ku: 'ئامانجمان',
    label_en: 'Excellence',
    sublabel_ku: 'بەردەوامی و کوالیتی',
    sublabel_en: 'Continuity & Superior Quality',
    icon: 'star',
    order_index: 4,
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '#hero', label_ku: 'سەرەکی', label_en: 'Home' },
  { id: 'about', href: '#about', label_ku: 'دەربارەی ئێمە', label_en: 'About Us' },
  { id: 'divisions', href: '#divisions', label_ku: 'بەشەکان', label_en: 'Divisions' },
  { id: 'admin-dept', href: '#departments', label_ku: 'بەشی کارگێڕی', label_en: 'Administration' },
  { id: 'import-dept', href: '#departments', label_ku: 'هاوردەکردن', label_en: 'Import' },
  { id: 'marketing-dept', href: '#departments', label_ku: 'مارکێتینگ', label_en: 'Marketing' },
  { id: 'sales-dept', href: '#departments', label_ku: 'فرۆشتن', label_en: 'Sales' },
  { id: 'leadership', href: '#leadership', label_ku: 'سەرۆکایەتی', label_en: 'Leadership' },
  { id: 'contact', href: '#contact', label_ku: 'پەیوەندی', label_en: 'Contact' },
];
