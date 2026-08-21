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

interface SellModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export function SellModal({ isOpen, onClose, lang }: SellModalProps) {
  const t = translations[lang].sellModal;
  const isRtl = lang === 'he' || lang === 'ar';
  
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const totalILS = amount ? (parseFloat(amount) * 3.5).toFixed(2) : '0.00';

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'bit': return t.bit;
      case 'paybox': return t.paybox;
      case 'bank': return t.bankTransfer;
      default: return method;
    }
  };

  const handleSubmit = () => {
    if (!amount || !paymentMethod || !accountNumber) return;
    
    const methodName = getPaymentMethodName(paymentMethod);
    const message = encodeURIComponent(
      `Hi, I want to sell ${amount} USDT.\n\nPayment method: ${methodName}\nAccount number: ${accountNumber}\nI will receive: ${totalILS} ILS`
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
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
            <span className="text-xl font-bold text-white">₪</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-6 text-center">{t.title}</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sell-amount" className="text-slate-300">{t.amountLabel}</Label>
            <Input
              id="sell-amount"
              type="number"
              placeholder={t.amountPlaceholder}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-teal-500 focus:ring-teal-500/20"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300">{t.paymentMethod}</Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger className="bg-slate-800 border-slate-700 text-white focus:border-teal-500 focus:ring-teal-500/20">
                <SelectValue placeholder={t.selectPayment} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="bit">{t.bit}</SelectItem>
                <SelectItem value="paybox">{t.paybox}</SelectItem>
                <SelectItem value="bank">{t.bankTransfer}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="account" className="text-slate-300">{t.accountLabel}</Label>
            <Input
              id="account"
              type="text"
              placeholder={t.accountPlaceholder}
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-teal-500 focus:ring-teal-500/20"
            />
          </div>

          <div className="bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-xl p-4 border border-teal-500/20">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">{t.totalLabel}</span>
              <span className="text-2xl font-bold text-teal-400">₪{totalILS}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">1 USDT = 3.5 ILS</p>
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
              disabled={!amount || !paymentMethod || !accountNumber}
              className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700 font-semibold"
            >
              {t.submitButton}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
