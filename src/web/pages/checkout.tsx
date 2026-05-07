import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { CreditCard, Building2, Wallet, ChevronRight, Lock, Check, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../lib/store';

const paymentMethods = [
  { id: 'stripe', icon: CreditCard, label: 'Stripe', desc: 'Visa, Mastercard, Amex', color: 'text-blue-500' },
  { id: 'bog', icon: Building2, label: 'Bank of Georgia', desc: 'BOG Pay, ონლაინ გადახდა', color: 'text-red-500' },
  { id: 'tbc', icon: Wallet, label: 'TBC Pay', desc: 'TBC Bank, Space', color: 'text-green-500' },
];

export default function Checkout() {
  const { t } = useTranslation();
  const { items, total, clearCart } = useCartStore();
  const [payment, setPayment] = useState('stripe');
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: 'თბილისი', address: '', zip: ''
  });

  const subtotal = total();
  const tax = subtotal * 0.18;
  const shipping = subtotal > 500 ? 0 : 15;
  const grandTotal = subtotal + tax + shipping;

  if (step === 'success') {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center mx-auto shadow-lg shadow-primary/30">
            <Check size={36} className="text-white" />
          </div>
          <div>
            <h1 className="font-display font-black text-4xl mb-2">შეკვეთა განთავსდა!</h1>
            <p className="text-muted-foreground">გმადლობთ შეძენისთვის. დადასტურება გამოგეგზავნებათ ელ-ფოსტაზე.</p>
          </div>
          <Link href="/">
            <button className="gradient-bg text-white px-8 py-4 rounded-xl font-bold w-full">
              მთავარ გვერდზე დაბრუნება
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link href="/products">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <ArrowLeft size={18} />
            </button>
          </Link>
          <div>
            <h1 className="font-display font-black text-3xl md:text-4xl">{t('checkout.title')}</h1>
            <p className="text-muted-foreground text-sm mt-0.5">{items.length} პროდუქტი</p>
          </div>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-10">
          {[{ label: 'მიწოდება', id: 'details' }, { label: 'გადახდა', id: 'payment' }].map((s, i) => (
            <div key={s.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step === s.id ? 'gradient-bg text-white' : 'bg-muted text-muted-foreground'
              }`}>{i + 1}</div>
              <span className={`text-sm font-medium ${step === s.id ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
              {i < 1 && <ChevronRight size={16} className="text-muted-foreground" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr,400px] gap-8">
          {/* Left */}
          <div className="space-y-6">
            {step === 'details' && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="font-display font-bold text-lg mb-4">მიწოდების ინფორმაცია</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: 'name', label: 'სახელი, გვარი', type: 'text', cols: 2 },
                      { key: 'email', label: 'ელ-ფოსტა', type: 'email', cols: 1 },
                      { key: 'phone', label: 'ტელეფონი', type: 'tel', cols: 1 },
                      { key: 'city', label: 'ქალაქი', type: 'text', cols: 1 },
                      { key: 'zip', label: 'საფოსტო ინდექსი', type: 'text', cols: 1 },
                      { key: 'address', label: 'მისამართი', type: 'text', cols: 2 },
                    ].map(field => (
                      <div key={field.key} className={field.cols === 2 ? 'col-span-2' : ''}>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={form[field.key as keyof typeof form]}
                          onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setStep('payment')}
                  className="w-full gradient-bg text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  გადახდაზე გადასვლა <ChevronRight size={18} />
                </button>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="font-display font-bold text-lg mb-4">{t('checkout.payment_method')}</h2>
                  <div className="space-y-3">
                    {paymentMethods.map(pm => (
                      <motion.button
                        key={pm.id}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setPayment(pm.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                          payment === pm.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl ${payment === pm.id ? 'gradient-bg' : 'bg-muted'} flex items-center justify-center`}>
                          <pm.icon size={18} className={payment === pm.id ? 'text-white' : pm.color} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm">{pm.label}</p>
                          <p className="text-xs text-muted-foreground">{pm.desc}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          payment === pm.id ? 'border-primary bg-primary' : 'border-muted-foreground'
                        }`}>
                          {payment === pm.id && <Check size={10} className="text-white" />}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Placeholder integration notice */}
                  <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-medium flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-amber-500/20 flex items-center justify-center text-xs">!</span>
                      Payment integration ready — connect Stripe/BOG/TBC credentials to activate
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('details')}
                    className="flex-1 border border-border py-4 rounded-xl font-bold hover:bg-muted transition-colors flex items-center justify-center gap-2"
                  >
                    <ArrowLeft size={16} /> უკან
                  </button>
                  <button
                    onClick={() => { clearCart(); setStep('success'); }}
                    className="flex-1 gradient-bg text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/30"
                  >
                    <Lock size={16} /> {t('checkout.place_order')}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h2 className="font-display font-bold text-lg mb-4">{t('checkout.order_summary')}</h2>
              <div className="space-y-3 max-h-60 overflow-y-auto scrollbar-hide">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                    </div>
                    <p className="font-mono font-bold text-sm shrink-0">{(item.product.price * item.quantity).toLocaleString()} ₾</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border mt-4 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">ჯამი</span>
                  <span className="font-mono">{subtotal.toLocaleString()} ₾</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">დღგ (18%)</span>
                  <span className="font-mono">{tax.toFixed(0)} ₾</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">მიწოდება</span>
                  <span className="font-mono">{shipping === 0 ? 'უფასო' : `${shipping} ₾`}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-display font-black">სულ</span>
                  <span className="font-display font-black text-xl gradient-text">{grandTotal.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} ₾</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <Lock size={14} className="text-emerald-500 shrink-0" />
                <p className="text-xs text-emerald-600 dark:text-emerald-400">დაცული SSL გადახდა</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
