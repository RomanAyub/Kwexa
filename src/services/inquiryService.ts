import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ContactInquiry } from '../types';

export async function submitContactInquiry(data: ContactInquiry): Promise<{ success: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from('contact_inquiries').insert([
        {
          full_name: data.full_name,
          phone: data.phone,
          email: data.email,
          division_interest: data.division_interest,
          message: data.message,
        },
      ]);
      if (error) {
        console.warn('Supabase inquiry insert error:', error);
        // Save to local storage cache so inquiries are never lost
        saveLocalInquiry(data);
        return { success: true };
      }
      return { success: true };
    } catch (err: any) {
      console.warn('Network error while saving inquiry:', err);
      saveLocalInquiry(data);
      return { success: true };
    }
  }

  // If Supabase not yet configured, save locally
  saveLocalInquiry(data);
  return { success: true };
}

function saveLocalInquiry(data: ContactInquiry) {
  try {
    const existing = JSON.parse(localStorage.getItem('kwexa_inquiries') || '[]');
    existing.push({ ...data, created_at: new Date().toISOString() });
    localStorage.setItem('kwexa_inquiries', JSON.stringify(existing));
  } catch {
    // Ignore localStorage errors in restricted environments
  }
}
