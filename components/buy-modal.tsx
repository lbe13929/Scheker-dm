'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { translations, Language } from '@/lib/translations';

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export function BuyModal({ isOpen, onClose, lang }: BuyModalProps) {
  const t = translations[lang].buyModal;
  const isRtl = lang === 'he' || lang === 'ar';
  
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [network, setNetwork] = useState('');

  const totalILS = amount ? (parseFloat(amount) * 4.4).toFixed(2) : '0.00';

  const handleSubmit = () => {
    if (!amount || !address || !network) return;
    
    const message = encodeURIComponent(
      `Hi, I want to buy ${amount} USDT.\n\nMy USDT address: ${address}\nNetwork: ${network}\nTotal: ${totalILS} ILS`
    );
    
    window.open(`https://wa.me/972553015246?text=${message}`, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div 
        className="relative w-full max-w-lg bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl"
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

        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="text-xl font-bold text-white">₪</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-6 text-center">{t.title}</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-slate-300">{t.amountLabel}</Label>
            <Input
              id="amount"
              type="number"
              placeholder={t.amountPlaceholder}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:ring-emerald-500/20"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-slate-300">{t.addressLabel}</Label>
            <Input
              id="address"
              type="text"
              placeholder={t.addressPlaceholder}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:ring-emerald-500/20"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300">{t.networkLabel}</Label>
            <Select value={network} onValueChange={setNetwork}>
              <SelectTrigger className="bg-slate-800 border-slate-700 text-white focus:border-emerald-500 focus:ring-emerald-500/20">
                <SelectValue placeholder={t.selectNetwork} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="TRC20">{t.trc20}</SelectItem>
                <SelectItem value="ERC20">{t.erc20}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl p-4 border border-emerald-500/20">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">{t.totalLabel}</span>
              <span className="text-2xl font-bold text-emerald-400">₪{totalILS}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">1 USDT = 4.4 ILS</p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              {t.cancel}
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!amount || !address || !network}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 font-semibold"
            >
              {t.submitButton}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
