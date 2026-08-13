import React, { useState } from 'react';
import { SiteContent, SiteSettings, CompanyDivision } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { submitContactInquiry } from '../../services/inquiryService';
import { Phone, Mail, MapPin, Send, CheckCircle2, Building, MessageSquare, Clock } from 'lucide-react';

interface ContactSectionProps {
  content: SiteContent['contact'];
  settings: SiteSettings;
  divisions: CompanyDivision[];
  preselectedDivision?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  content,
  settings,
  divisions,
  preselectedDivision = '',
}) => {
  const { language, isRtl, t } = useLanguage();

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    division_interest: preselectedDivision || '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.full_name || !formData.phone || !formData.message) return;

    setIsSubmitting(true);
    try {
      await submitContactInquiry(formData);
      setSubmitted(true);
      setFormData({
        full_name: '',
        phone: '',
        email: '',
        division_interest: '',
        message: '',
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden bg-[#050811]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left / Contact Information Card (Matching Reference Layout) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/30 border border-[#c59d48]/30 text-xs font-semibold text-[#fce881] mb-3">
                <Building className="w-3.5 h-3.5 text-[#e5be60]" />
                <span>{t('ناوەندی پەیوەندی', 'Corporate Contact')}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-kurdish text-white tracking-tight">
                <span className="gold-gradient-text">{t(content.title_ku, content.title_en)}</span>
              </h2>
              <p className="mt-4 text-sm text-slate-300 font-light leading-relaxed">
                {t(content.subtitle_ku, content.subtitle_en)}
              </p>

              {/* Contact Details List */}
              <div className="mt-8 space-y-4">
                {/* Phone */}
                <a
                  id="contact-phone-link"
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-[#c59d48]/50 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-[#c59d48]/30 flex items-center justify-center text-[#e5be60] group-hover:scale-105 transition-transform flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      {t('ژمارەی پەیوەندی ڕاستەوخۆ', 'Direct Corporate Line')}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white font-mono dir-ltr inline-block group-hover:text-[#fce881] transition-colors">
                      {settings.phone}
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  id="contact-email-link"
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-[#c59d48]/50 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-[#c59d48]/30 flex items-center justify-center text-[#e5be60] group-hover:scale-105 transition-transform flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      {t('ئیمەیڵی فەرمی', 'Official Email Address')}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white group-hover:text-[#fce881] transition-colors">
                      {settings.email}
                    </span>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-[#c59d48]/30 flex items-center justify-center text-[#e5be60] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      {t('مەڵبەندی سەرەکی کۆمپانیا', 'Headquarters Location')}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {t(
                        'شەقامی گوڵان ١٢١ بەختیاری، هەولێر، هەرێمی کوردستان، عێراق',
                        settings.address
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Note */}
            <div className="mt-8 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#e5be60] flex-shrink-0" />
              <span className="text-xs text-slate-300">
                {t(
                  'کاتی دەوام: شەممە تا پێنجشەممە | ٩:٠٠ بەیانی تا ٦:٠٠ ئێوارە',
                  'Office Hours: Saturday – Thursday | 9:00 AM – 6:00 PM (GMT+3)'
                )}
              </span>
            </div>
          </div>

          {/* Right / Interactive Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="luxury-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#c59d48]/30 shadow-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-white mb-6 pb-3 border-b border-slate-800">
                <MessageSquare className="w-4 h-4 text-[#e5be60]" />
                <span>{t('ناردنی پەیام و داواکاری هاوبەشی', 'Submit Inquiry or Partnership Proposal')}</span>
              </div>

              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-kurdish">
                    {t(content.form_success_ku, content.form_success_en)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-md">
                    {t(
                      'دەستەی پەیوەندییەکان و ستافی کوێخا گروپ بە زووترین کات وەڵامتان دەدەنەوە.',
                      'Our corporate relations team will review your inquiry and follow up shortly.'
                    )}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-lg border border-[#c59d48]/50 text-xs font-semibold text-[#fce881] hover:bg-slate-800 transition-colors"
                  >
                    {t('ناردنی پەیامێکی تر', 'Send Another Message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t(content.form_name_ku, content.form_name_en)} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        placeholder={t('ناوی بەڕێزت', 'Your full name')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-[#c59d48] focus:ring-1 focus:ring-[#c59d48] text-sm text-white placeholder-slate-500 outline-none transition-all"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t(content.form_phone_ku, content.form_phone_en)} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+964 750 000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-[#c59d48] focus:ring-1 focus:ring-[#c59d48] text-sm text-white placeholder-slate-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t(content.form_email_ku, content.form_email_en)}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-[#c59d48] focus:ring-1 focus:ring-[#c59d48] text-sm text-white placeholder-slate-500 outline-none transition-all"
                      />
                    </div>

                    {/* Division of Interest */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t(content.form_division_ku, content.form_division_en)}
                      </label>
                      <select
                        value={formData.division_interest}
                        onChange={(e) => setFormData({ ...formData, division_interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-[#c59d48] focus:ring-1 focus:ring-[#c59d48] text-sm text-white outline-none transition-all"
                      >
                        <option value="">{t('سەرجەم بەشەکان / کارگێڕی گشتی', 'General Corporate / All Divisions')}</option>
                        {divisions.map((d) => (
                          <option key={d.id} value={language === 'ku' ? d.name_ku : d.name_en}>
                            {t(d.name_ku, d.name_en)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t(content.form_message_ku, content.form_message_en)} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t('دەقی پەیامەکەت یان داواکارییەکەت...', 'Please write your message, inquiry, or partnership request...')}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-[#c59d48] focus:ring-1 focus:ring-[#c59d48] text-sm text-white placeholder-slate-500 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="gold-gradient-btn w-full py-3.5 rounded-xl text-sm font-bold text-[#050811] flex items-center justify-center gap-2 shadow-lg shadow-amber-950/30 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? t('تکایە چاوەڕوان بە...', 'Sending...') : t(content.form_submit_ku, content.form_submit_en)}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
