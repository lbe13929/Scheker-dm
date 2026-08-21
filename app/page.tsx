'use client';

import { useState } from 'react';
import { 
  Shield, 
  Zap, 
  Clock, 
  BadgeCheck, 
  Star,
  ArrowUpDown,
  Users,
  TrendingUp,
  MessageCircle,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FloatingIcons, BTCIcon, ETHIcon, USDTIcon, ILSIcon } from '@/components/floating-icons';
import { LanguageSwitcher } from '@/components/language-switcher';
import { BuyModal } from '@/components/buy-modal';
import { SellModal } from '@/components/sell-modal';
import { translations, reviews, Language } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Language>('he');
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [sellModalOpen, setSellModalOpen] = useState(false);

  const t = translations[lang];
  const currentReviews = reviews[lang];
  const isRtl = lang === 'he' || lang === 'ar';

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/972553015246', '_blank');
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-foreground"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <span className="text-lg font-bold text-white">₪</span>
              </div>
              <span className="text-lg font-bold text-white">Shekel</span>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Trading App Style */}
      <section 
        id="home" 
        className="relative min-h-screen flex flex-col pt-14 pb-4 px-4 overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Floating Icons */}
        <FloatingIcons />

        <div className="relative z-10 flex-1 flex flex-col max-w-lg mx-auto w-full">
          {/* Header with Verification */}
          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              <BadgeCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">{t.about.verification}</span>
            </div>
          </div>

          {/* Main Trading Card */}
          <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-5 mb-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold text-white bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">USDT/ILS</h1>
                <p className="text-xs text-slate-400">Israel's Most Trusted</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
                  <USDTIcon className="w-6 h-6 text-emerald-400" />
                </div>
                <ArrowUpDown className="w-4 h-4 text-slate-500" />
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                  <ILSIcon className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </div>

            {/* Fixed Price Display */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl p-4 border border-emerald-500/20 backdrop-blur-sm">
                <p className="text-xs text-slate-400 mb-1">{t.rates.buyRate}</p>
                <p className="text-2xl font-bold text-emerald-400">{t.rates.buyPrice}</p>
              </div>
              <div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-xl p-4 border border-teal-500/20 backdrop-blur-sm">
                <p className="text-xs text-slate-400 mb-1">{t.rates.sellRate}</p>
                <p className="text-2xl font-bold text-teal-400">{t.rates.sellPrice}</p>
              </div>
            </div>

            {/* Quick Trade Buttons */}
            <div className="flex gap-3">
              <Button
                size="lg"
                onClick={() => setBuyModalOpen(true)}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white hover:from-emerald-600 hover:via-teal-700 hover:to-cyan-700 rounded-xl font-semibold text-sm shadow-lg shadow-emerald-500/30 transition-all duration-300"
              >
                {t.hero.buyButton}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setSellModalOpen(true)}
                className="flex-1 py-3 border-teal-500/50 text-teal-400 hover:bg-teal-500/10 rounded-xl font-semibold text-sm transition-all duration-300"
              >
                {t.hero.sellButton}
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-3 text-center border border-slate-700/50 backdrop-blur-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mx-auto mb-1 border border-emerald-500/30">
                <Users className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-lg font-bold text-white">10K+</p>
              <p className="text-xs text-slate-400">{t.about.stats.usersLabel}</p>
            </div>
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-3 text-center border border-slate-700/50 backdrop-blur-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mx-auto mb-1 border border-emerald-500/30">
                <ArrowUpDown className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-lg font-bold text-white">50K+</p>
              <p className="text-xs text-slate-400">{t.about.stats.transactionsLabel}</p>
            </div>
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-3 text-center border border-slate-700/50 backdrop-blur-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mx-auto mb-1 border border-emerald-500/30">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-lg font-bold text-white">₪50M+</p>
              <p className="text-xs text-slate-400">{t.about.stats.volumeLabel}</p>
            </div>
          </div>

          {/* Introduction Content */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
            <h2 className="text-sm font-bold text-white mb-2 bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">{t.hero.title}</h2>
            <p className="text-xs text-slate-400 mb-3">{t.hero.description}</p>
            
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg border border-emerald-500/30">
                <Zap className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">Fast</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg border border-emerald-500/30">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">Secure</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg border border-emerald-500/30">
                <BadgeCheck className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Compact */}
      <section className="py-6 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-lg font-bold text-white mb-4 text-center">{t.features.title}</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <Zap className="w-6 h-6 text-emerald-400 mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">{t.features.speed.title}</h3>
              <p className="text-xs text-slate-400">{t.features.speed.description}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <Shield className="w-6 h-6 text-emerald-400 mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">{t.features.security.title}</h3>
              <p className="text-xs text-slate-400">{t.features.security.description}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <Clock className="w-6 h-6 text-emerald-400 mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">{t.features.support.title}</h3>
              <p className="text-xs text-slate-400">{t.features.support.description}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <BadgeCheck className="w-6 h-6 text-emerald-400 mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">{t.features.verified.title}</h3>
              <p className="text-xs text-slate-400">{t.features.verified.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-6 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-lg font-bold text-white mb-4 text-center">Trading Gallery</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative group overflow-hidden rounded-xl bg-slate-800 border border-slate-700">
              <div className="w-full h-32 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                <span className="text-4xl">🏪</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white text-xs font-medium">Carmel Market</p>
            </div>
            <div className="relative group overflow-hidden rounded-xl bg-slate-800 border border-slate-700">
              <div className="w-full h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <span className="text-4xl">📱</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white text-xs font-medium">Digital Trading</p>
            </div>
            <div className="relative group overflow-hidden rounded-xl bg-slate-800 border border-slate-700">
              <div className="w-full h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                <span className="text-4xl">💵</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white text-xs font-medium">Cash Transactions</p>
            </div>
            <div className="relative group overflow-hidden rounded-xl bg-slate-800 border border-slate-700">
              <div className="w-full h-32 bg-gradient-to-br from-pink-500/20 to-red-500/20 flex items-center justify-center">
                <span className="text-4xl">📊</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white text-xs font-medium">BingX Platform</p>
            </div>
            <div className="relative group overflow-hidden rounded-xl col-span-2 bg-slate-800 border border-slate-700">
              <div className="w-full h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                <span className="text-4xl">₮</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white text-xs font-medium">USDT Digital Currency</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Compact */}
      <section className="py-6 px-4 bg-slate-900/50">
        <div className="max-w-lg mx-auto">
          <h2 className="text-lg font-bold text-white mb-3 text-center">{t.about.title}</h2>
          <p className="text-sm text-slate-400 text-center mb-4">{t.about.description}</p>
          <div className="bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/20 mb-4">
            <p className="text-xs text-emerald-400 text-center">{t.about.kyc}</p>
          </div>
          <div className="flex justify-center gap-3">
            <Button
              size="sm"
              onClick={() => setBuyModalOpen(true)}
              className="bg-emerald-500 text-white hover:bg-emerald-600"
            >
              {t.hero.buyButton}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setSellModalOpen(true)}
              className="border-teal-500/50 text-teal-400 hover:bg-teal-500/10"
            >
              {t.hero.sellButton}
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section - Compact */}
      <section className="py-6 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-lg font-bold text-white mb-4 text-center">{t.reviews.title}</h2>
          <div className="space-y-3">
            {currentReviews.slice(0, 3).map((review, index) => (
              <div 
                key={index}
                className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
              >
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 mb-2">{`"${review.text}"`}</p>
                <p className="text-xs text-slate-500 font-medium">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-6 border-t border-slate-800/50">
        <div className="max-w-lg mx-auto px-4 text-center">
          <p className="text-xs text-slate-500">
            © 2024 Shekel Exchange. {t.footer.rights}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {t.footer.disclaimer}
          </p>
        </div>
      </footer>

      {/* WhatsApp Floating Button - Premium Design */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 w-20 h-20 bg-gradient-to-br from-[#25D366] via-[#128C7E] to-[#075E54] rounded-2xl flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 transition-all duration-300 border border-white/20"
        aria-label="Contact us on WhatsApp"
      >
        <div className="relative">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
          </div>
        </div>
      </button>

      {/* Modals */}
      <BuyModal isOpen={buyModalOpen} onClose={() => setBuyModalOpen(false)} lang={lang} />
      <SellModal isOpen={sellModalOpen} onClose={() => setSellModalOpen(false)} lang={lang} />
    </div>
  );
}
