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
<div className="lg:col-span-12 max-w-5xl mx-auto w-full flex flex-col justify-between">            <div>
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

          
        </div>
      </div>
    </section>
  );
};
