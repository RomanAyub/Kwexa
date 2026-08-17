import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { SiteContent, SiteSettings, StatisticItem, CompanyDivision, KeyDepartment, LeadershipInfo } from '../types';
import { INITIAL_CONTENT, INITIAL_SETTINGS, INITIAL_LEADERSHIP } from '../data/initialContent';
import { INITIAL_STATS } from '../data/statsData';
import { INITIAL_DIVISIONS } from '../data/divisionsData';
import { INITIAL_DEPARTMENTS } from '../data/departmentsData';

export async function fetchSiteData(): Promise<{
  settings: SiteSettings;
  content: SiteContent;
  stats: StatisticItem[];
  divisions: CompanyDivision[];
  departments: KeyDepartment[];
  leadership: LeadershipInfo;
  isLive: boolean;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      settings: INITIAL_SETTINGS,
      content: INITIAL_CONTENT,
      stats: INITIAL_STATS,
      divisions: INITIAL_DIVISIONS,
      departments: INITIAL_DEPARTMENTS,
      leadership: INITIAL_LEADERSHIP,
      isLive: false,
    };
  }

  try {
    const [settingsRes, statsRes, divisionsRes, deptsRes, leadershipRes] = await Promise.allSettled([
      supabase.from('site_settings').select('*').limit(1).maybeSingle(),
      supabase.from('statistics').select('*').order('order_index', { ascending: true }),
      supabase.from('company_divisions').select('*').order('order_index', { ascending: true }),
      supabase.from('departments').select('*').order('order_index', { ascending: true }),
      supabase.from('leadership').select('*').limit(1).maybeSingle(),
    ]);

    const settings = settingsRes.status === 'fulfilled' && settingsRes.value.data
      ? (settingsRes.value.data as SiteSettings)
      : INITIAL_SETTINGS;


    const stats = statsRes.status === 'fulfilled' && statsRes.value.data && statsRes.value.data.length > 0
      ? (statsRes.value.data as StatisticItem[])
      : INITIAL_STATS;

    const divisions = divisionsRes.status === 'fulfilled' && divisionsRes.value.data && divisionsRes.value.data.length > 0
      ? (divisionsRes.value.data as CompanyDivision[])
      : INITIAL_DIVISIONS;

    const departments = deptsRes.status === 'fulfilled' && deptsRes.value.data && deptsRes.value.data.length > 0
      ? (deptsRes.value.data as KeyDepartment[])
      : INITIAL_DEPARTMENTS;

    const leadership = leadershipRes.status === 'fulfilled' && leadershipRes.value.data
      ? (leadershipRes.value.data as LeadershipInfo)
      : INITIAL_LEADERSHIP;

    return {
     settings,
      content: INITIAL_CONTENT,
      stats,
      divisions,
      departments,
      leadership,
      isLive: true,
    };
  } catch (error) {
    console.info('Supabase fetch failed or tables empty, using fallback structured content:', error);
    return {
      settings: INITIAL_SETTINGS,
      content: INITIAL_CONTENT,
      stats: INITIAL_STATS,
      divisions: INITIAL_DIVISIONS,
      departments: INITIAL_DEPARTMENTS,
      leadership: INITIAL_LEADERSHIP,
      isLive: false,
    };
  }
}
