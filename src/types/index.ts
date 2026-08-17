export type SupportedLanguage = 'ku' | 'en';

export interface SiteSettings {
  id?: string;
  site_name: string;
  established_year: number;
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  our_logo1_path: string;
  our_logo2_path: string;
}

export interface NavItem {
  id: string;
  href: string;
  label_ku: string;
  label_en: string;
}

export interface StatisticItem {
  id: string;
  value_ku: string;
  value_en: string;
  label_ku: string;
  label_en: string;
  sublabel_ku: string;
  sublabel_en: string;
  icon: string;
  order_index: number;
}

export interface CompanyDivision {
  id: number;
  number: number;
  slug: string;
  name_ku: string;
  name_en: string;
  subtitle_ku: string;
  subtitle_en: string;
  description_ku: string;
  description_en: string;
  icon_name: string;
  tag_color?: string;
}

export interface KeyDepartment {
  id: string;
  slug: string;
  title_ku: string;
  title_en: string;
  subtitle_ku?: string;
  subtitle_en?: string;
  description_ku: string;
  description_en: string;
  responsibilities_ku: string[];
  responsibilities_en: string[];
  icon: string;
}

export interface LeadershipInfo {
  name_ku: string;
  name_en: string;
  title_ku: string;
  title_en: string;
  company_ku: string;
  company_en: string;
  signature_text: string;
  established_ku: string;
  established_en: string;
  highlights_ku: string[];
  highlights_en: string[];
}

export interface SiteContent {
  hero: {
    badge_ku: string;
    badge_en: string;
    title_ku: string;
    title_en: string;
    slogan_ku: string;
    slogan_en: string;
    established_ku: string;
    established_en: string;
    description_ku: string;
    description_en: string;
    cta_about_ku: string;
    cta_about_en: string;
    cta_divisions_ku: string;
    cta_divisions_en: string;
  };
  about: {
    title_ku: string;
    title_en: string;
    quote_word_ku: string;
    quote_word_en: string;
    quote_meaning_ku: string;
    quote_meaning_en: string;
    paragraph1_ku: string;
    paragraph1_en: string;
    paragraph2_ku: string;
    paragraph2_en: string;
    paragraph3_ku: string;
    paragraph3_en: string;
  };
  divisions_header: {
    title_ku: string;
    title_en: string;
    subtitle_ku: string;
    subtitle_en: string;
  };
  departments_header: {
    title_ku: string;
    title_en: string;
    subtitle_ku: string;
    subtitle_en: string;
  };
  contact: {
    title_ku: string;
    title_en: string;
    subtitle_ku: string;
    subtitle_en: string;
    form_name_ku: string;
    form_name_en: string;
    form_phone_ku: string;
    form_phone_en: string;
    form_email_ku: string;
    form_email_en: string;
    form_division_ku: string;
    form_division_en: string;
    form_message_ku: string;
    form_message_en: string;
    form_submit_ku: string;
    form_submit_en: string;
    form_success_ku: string;
    form_success_en: string;
  };
  footer: {
    about_snippet_ku: string;
    about_snippet_en: string;
    quick_links_ku: string;
    quick_links_en: string;
    divisions_title_ku: string;
    divisions_title_en: string;
    contact_title_ku: string;
    contact_title_en: string;
    rights_ku: string;
    rights_en: string;
  };
}

export interface ContactInquiry {
  id?: string;
  full_name: string;
  phone: string;
  email: string;
  division_interest: string;
  message: string;
  created_at?: string;
}
