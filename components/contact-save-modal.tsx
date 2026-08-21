'use client';

import { X, MessageCircle, Check, Download, Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { translations, Language } from '@/lib/translations';
import { generateVCard, downloadVCard, SHEKEL_CONTACT_VCARD } from '@/lib/vcard';

interface ContactSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  lang: Language;
  whatsappNumber: string;
  orderInfo?: string;
}

export function ContactSaveModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  lang, 
  whatsappNumber,
  orderInfo 
}: ContactSaveModalProps) {
  const t = translations[lang].contactSaveModal;
  const isRtl = lang === 'he' || lang === 'ar';

  const handleDownloadVCard = () => {
    const vcardContent = generateVCard(SHEKEL_CONTACT_VCARD);
    downloadVCard(vcardContent, 'shekel-exchange-contact.vcf');
  };

  const handleConfirm = () => {
    // Auto-download vCard first
    handleDownloadVCard();
    
    // Show a brief message before WhatsApp redirect
    // This gives users time to see the download started
    setTimeout(() => {
      onConfirm();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        onClick={onClose}
      />
      
      <div 
        className="relative w-full max-w-lg bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t sm:border border-slate-700/50 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Mobile Handle */}
        <div className="hidden sm:block absolute top-4 right-4">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Mobile Bottom Handle */}
        <div className="sm:hidden w-12 h-1 bg-slate-700 rounded-full mx-auto mb-6" />

        {/* Premium Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-4">
            <div className="w-28 h-28 bg-gradient-to-br from-[#25D366] via-[#128C7E] to-[#075E54] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#25D366]/40 animate-pulse-slow relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-2 backdrop-blur-sm border border-white/30">
                  <span className="text-3xl font-bold text-white">₪</span>
                </div>
                <MessageCircle className="w-8 h-8 text-white/90" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg">
              <Check className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2 text-center bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-slate-400 text-center text-sm max-w-xs">
            {t.description}
          </p>
        </div>
        
        {/* Premium Contact Card */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-2xl p-5 mb-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
                <Smartphone className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{t.phoneNumber}</p>
                <p className="text-lg font-bold text-white tracking-wide">{whatsappNumber}</p>
              </div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30">
              <Check className="w-5 h-5 text-white" />
            </div>
          </div>
          
          {orderInfo && (
            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center mt-0.5">
                  <ArrowRight className="w-3 h-3 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">{t.orderPreview}</p>
                  <p className="text-sm text-emerald-400 font-medium">{orderInfo}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Process Steps */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-3 text-xs text-slate-400 bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-emerald-500/30 shrink-0">
              <span className="text-emerald-400 font-bold text-sm">1</span>
            </div>
            <span className="text-slate-300">{t.step1}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400 bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-emerald-500/30 shrink-0">
              <span className="text-emerald-400 font-bold text-sm">2</span>
            </div>
            <span className="text-slate-300">{t.step2}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400 bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-emerald-500/30 shrink-0">
              <span className="text-emerald-400 font-bold text-sm">3</span>
            </div>
            <span className="text-slate-300">{t.step3}</span>
          </div>
        </div>

        {/* Premium Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleConfirm}
            className="w-full bg-gradient-to-r from-[#25D366] via-[#128C7E] to-[#075E54] text-white hover:from-[#20BD5A] hover:via-[#0F7A6E] hover:to-[#065045] flex items-center justify-center gap-2 font-semibold py-4 text-base rounded-xl shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/40"
          >
            <Check className="w-5 h-5" />
            {t.confirmButton}
          </Button>
          
          <Button
            variant="outline"
            onClick={handleDownloadVCard}
            className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Download Contact Card Only
          </Button>
          
          <Button
            variant="ghost"
            onClick={onClose}
            className="w-full text-slate-500 hover:text-slate-300 py-2 transition-colors"
          >
            {t.cancelButton}
          </Button>
        </div>
      </div>
    </div>
  );
}