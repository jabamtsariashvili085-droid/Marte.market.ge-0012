import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import {
  Search, Scan, X, Plus, Minus, Trash2, Printer,
  CreditCard, Banknote, RefreshCw, FileText, Calculator,
  ChevronRight, Check, Home, AlertCircle
} from 'lucide-react';
import { products } from '../lib/products';
import type { Product } from '../lib/store';

interface SaleItem {
  product: Product;
  quantity: number;
}

export default function POS() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [saleItems, setSaleItems] = useState<SaleItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('card');
  const [showReceipt, setShowReceipt] = useState(false);
  const [showWaybill, setShowWaybill] = useState(false);
  const [cashInput, setCashInput] = useState('');
  const [receiptPrinted, setReceiptPrinted] = useState(false);
  const [accountingStatus, setAccountingStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const searchRef = useRef<HTMLInputElement>(null);

  const cats = ['', 'phones', 'speakers', 'headphones', 'tablets', 'accessories'];
  const catLabels: Record<string, string> = {
    '': 'ყველა', phones: '📱', speakers: '🔊', headphones: '🎧', tablets: '📲', accessories: '🔌'
  };

  const filtered = products.filter(p => {
    const q = query.toLowerCase();
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.barcode.includes(q) || p.sku.toLowerCase().includes(q);
    const matchCat = !selectedCat || p.category === selectedCat;
    return matchQuery && matchCat;
  });

  const addToSale = (product: Product) => {
    setSaleItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) setSaleItems(prev => prev.filter(i => i.product.id !== id));
    else setSaleItems(prev => prev.map(i => i.product.id === id ? { ...i, quantity: qty } : i));
  };

  const subtotal = saleItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;
  const cashAmount = parseFloat(cashInput) || 0;
  const change = cashAmount - total;

  const handleBarcodeInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const found = products.find(p => p.barcode === query || p.sku === query);
      if (found) { addToSale(found); setQuery(''); }
    }
  };

  const handlePay = () => {
    if (saleItems.length === 0) return;
    setShowReceipt(true);
  };

  const handleNewSale = () => {
    setSaleItems([]);
    setShowReceipt(false);
    setReceiptPrinted(false);
    setCashInput('');
    setAccountingStatus('idle');
    setQuery('');
    setTimeout(() => searchRef.current?.focus(), 100);
  };

  const handleAccountingSync = () => {
    setAccountingStatus('syncing');
    setTimeout(() => setAccountingStatus('synced'), 2000);
  };

  // Focus search on mount
  useEffect(() => { searchRef.current?.focus(); }, []);

  // Quick amount buttons
  const quickAmounts = [50, 100, 200, 500, 1000, 2000];

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* POS Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <span className="text-white font-display font-black text-sm">M</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-base leading-none">MARTE POS</h1>
            <p className="text-[10px] text-muted-foreground font-mono">
              {new Date().toLocaleString('ka-GE', { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
            accountingStatus === 'synced' ? 'bg-emerald-500/10 text-emerald-500' :
            accountingStatus === 'syncing' ? 'bg-amber-500/10 text-amber-500 animate-pulse' :
            'bg-muted text-muted-foreground'
          }`}>
            <RefreshCw size={11} className={accountingStatus === 'syncing' ? 'animate-spin' : ''} />
            {accountingStatus === 'synced' ? 'FINA ✓' : accountingStatus === 'syncing' ? 'სინქრ...' : 'FINA'}
          </div>
          <Link href="/admin">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
              <Home size={16} />
            </button>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT: Products Grid */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search + Category */}
          <div className="p-3 space-y-2 border-b border-border">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Scan size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={searchRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleBarcodeInput}
                placeholder={`${t('pos.search_product')} / ${t('pos.scan_barcode')}`}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:outline-none text-sm"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {cats.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCat === cat ? 'gradient-bg text-white' : 'bg-card border border-border hover:border-primary/40'
                  }`}
                >
                  {catLabels[cat]} {cat ? t(`categories.${cat}`) : 'ყველა'}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto p-3 scrollbar-hide">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {filtered.map(p => {
                const inSale = saleItems.find(i => i.product.id === p.id);
                return (
                  <motion.button
                    key={p.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => p.inStock && addToSale(p)}
                    disabled={!p.inStock}
                    className={`relative text-left p-3 rounded-xl border transition-all ${
                      !p.inStock ? 'opacity-40 cursor-not-allowed bg-muted border-border' :
                      inSale ? 'border-primary bg-primary/5' :
                      'bg-card border-border hover:border-primary/40 hover:shadow-sm active:bg-muted'
                    }`}
                  >
                    {inSale && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 gradient-bg rounded-full flex items-center justify-center">
                        <span className="text-white text-[10px] font-bold">{inSale.quantity}</span>
                      </div>
                    )}
                    <img src={p.image} alt={p.name} className="w-full aspect-square object-cover rounded-lg mb-2" />
                    <p className="text-xs font-semibold leading-tight line-clamp-2 mb-1">{p.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono mb-1">{p.sku}</p>
                    <p className="font-mono font-bold text-sm text-primary">{p.price.toLocaleString()} ₾</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Sale Panel */}
        <div className="w-80 xl:w-96 flex flex-col border-l border-border bg-card">
          {/* Sale Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <span className="font-display font-bold text-base">{t('pos.current_sale')}</span>
            {saleItems.length > 0 && (
              <button
                onClick={handleNewSale}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <X size={12} /> {t('pos.void')}
              </button>
            )}
          </div>

          {/* Sale Items */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            {saleItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-6">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                  <Calculator size={24} className="text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">სკანირეთ ბარკოდი ან\nაირჩიეთ პროდუქტი</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {saleItems.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3 px-4 py-3">
                    <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground font-mono">{item.product.price.toLocaleString()} ₾/ც</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-lg bg-muted hover:bg-border flex items-center justify-center transition-colors"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="font-mono font-bold text-xs w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-lg bg-muted hover:bg-border flex items-center justify-center transition-colors"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                    <span className="font-mono font-bold text-sm text-primary w-16 text-right shrink-0">
                      {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                    <button onClick={() => updateQty(item.product.id, 0)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Totals */}
          <div className="border-t border-border p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('pos.subtotal')}</span>
              <span className="font-mono font-bold">{subtotal.toLocaleString()} ₾</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('pos.tax')}</span>
              <span className="font-mono font-bold">{tax.toFixed(2)} ₾</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="font-display font-bold text-lg">{t('pos.total')}</span>
              <span className="font-display font-black text-xl gradient-text">{total.toFixed(2)} ₾</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="px-4 pb-3">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  paymentMethod === 'card' ? 'gradient-bg text-white' : 'border border-border hover:border-primary/40'
                }`}
              >
                <CreditCard size={15} /> {t('pos.card')}
              </button>
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  paymentMethod === 'cash' ? 'gradient-bg text-white' : 'border border-border hover:border-primary/40'
                }`}
              >
                <Banknote size={15} /> {t('pos.cash')}
              </button>
            </div>

            {/* Cash amount input */}
            {paymentMethod === 'cash' && (
              <div className="mb-3">
                <input
                  value={cashInput}
                  onChange={e => setCashInput(e.target.value)}
                  placeholder="მიღებული თანხა..."
                  className="w-full px-3 py-2 rounded-xl border border-border bg-muted text-sm font-mono focus:outline-none focus:border-primary mb-2"
                  type="number"
                />
                <div className="grid grid-cols-3 gap-1.5">
                  {quickAmounts.map(amt => (
                    <button
                      key={amt}
                      onClick={() => setCashInput(String(amt))}
                      className="py-1.5 rounded-lg bg-muted hover:bg-border text-xs font-mono font-bold transition-colors"
                    >
                      {amt}₾
                    </button>
                  ))}
                </div>
                {cashAmount >= total && total > 0 && (
                  <div className="mt-2 p-2 rounded-lg bg-emerald-500/10 flex justify-between text-sm">
                    <span className="text-muted-foreground">ხურდა</span>
                    <span className="font-mono font-bold text-emerald-500">{change.toFixed(2)} ₾</span>
                  </div>
                )}
              </div>
            )}

            {/* Pay Button */}
            <button
              onClick={handlePay}
              disabled={saleItems.length === 0 || (paymentMethod === 'cash' && cashAmount < total)}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                saleItems.length > 0 && (paymentMethod !== 'cash' || cashAmount >= total)
                  ? 'gradient-bg text-white hover:opacity-90 shadow-lg shadow-primary/30'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {t('pos.pay')} {total > 0 && <span className="font-mono">{total.toFixed(2)} ₾</span>}
            </button>

            {/* Utility Buttons */}
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              <button
                onClick={() => setShowWaybill(true)}
                className="flex flex-col items-center gap-1 py-2 rounded-xl border border-border hover:border-primary/40 transition-colors text-muted-foreground hover:text-foreground"
              >
                <Printer size={14} />
                <span className="text-[10px]">ზედნადები</span>
              </button>
              <button
                onClick={handleAccountingSync}
                className={`flex flex-col items-center gap-1 py-2 rounded-xl border transition-colors ${
                  accountingStatus === 'synced' ? 'border-emerald-500/30 text-emerald-500' : 'border-border hover:border-primary/40 text-muted-foreground hover:text-foreground'
                }`}
              >
                <RefreshCw size={14} className={accountingStatus === 'syncing' ? 'animate-spin' : ''} />
                <span className="text-[10px]">FINA/ORIS</span>
              </button>
              <button
                onClick={handleNewSale}
                className="flex flex-col items-center gap-1 py-2 rounded-xl border border-border hover:border-primary/40 transition-colors text-muted-foreground hover:text-foreground"
              >
                <RefreshCw size={14} />
                <span className="text-[10px]">ახალი</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceipt && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => !receiptPrinted && setShowReceipt(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-sm mx-auto bg-card border border-border rounded-2xl z-50 overflow-hidden shadow-2xl"
            >
              <div className="p-5 border-b border-border flex items-center justify-between">
                <h3 className="font-display font-bold">{t('pos.fiscal_receipt')}</h3>
                <span className="text-xs font-mono text-muted-foreground">
                  #{String(Math.floor(Math.random() * 90000 + 10000))}
                </span>
              </div>

              {/* Receipt Content */}
              <div className="p-5 font-mono text-xs space-y-1 bg-white dark:bg-gray-950">
                <div className="text-center mb-3">
                  <p className="font-bold text-base">MARTE</p>
                  <p className="text-muted-foreground">საიდ.კოდი: 405123456</p>
                  <p className="text-muted-foreground">თბილისი, ქართველთა ქ. 4</p>
                  <p className="text-muted-foreground">{new Date().toLocaleString('ka-GE')}</p>
                </div>
                <div className="border-t border-dashed border-muted-foreground pt-2 space-y-1">
                  {saleItems.map(item => (
                    <div key={item.product.id} className="flex justify-between">
                      <span className="flex-1 truncate">{item.product.name}</span>
                      <span className="shrink-0 ml-2">{item.quantity}x{item.product.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-dashed border-muted-foreground pt-2 space-y-0.5">
                  <div className="flex justify-between"><span>ჯამი</span><span>{subtotal.toLocaleString()} ₾</span></div>
                  <div className="flex justify-between"><span>დღგ (18%)</span><span>{tax.toFixed(2)} ₾</span></div>
                  <div className="flex justify-between font-bold border-t border-dashed border-muted-foreground pt-1 mt-1">
                    <span>სულ</span><span>{total.toFixed(2)} ₾</span>
                  </div>
                  {paymentMethod === 'cash' && cashAmount > 0 && (
                    <>
                      <div className="flex justify-between"><span>მიღებული</span><span>{cashAmount.toFixed(2)} ₾</span></div>
                      <div className="flex justify-between"><span>ხურდა</span><span>{Math.max(0, change).toFixed(2)} ₾</span></div>
                    </>
                  )}
                  <div className="flex justify-between"><span>გადახდა</span><span>{paymentMethod === 'cash' ? 'ნაღდი' : 'ბარათი'}</span></div>
                </div>
                <p className="text-center text-muted-foreground mt-3 border-t border-dashed border-muted-foreground pt-2">
                  გმადლობთ შეძენისთვის!<br />www.marte.ge
                </p>
                <div className="flex justify-center mt-2">
                  <div className="w-24 h-6 bg-current opacity-80" style={{
                    backgroundImage: 'repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 5px)'
                  }} />
                </div>
              </div>

              <div className="p-4 flex gap-2">
                <button
                  onClick={() => { setReceiptPrinted(true); setTimeout(() => { handleNewSale(); }, 500); }}
                  className="flex-1 gradient-bg text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Printer size={15} /> {t('pos.print_receipt')}
                </button>
                <button
                  onClick={() => setShowReceipt(false)}
                  className="flex-1 border border-border py-3 rounded-xl font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
                >
                  <X size={15} /> დახურვა
                </button>
              </div>
              <div className="px-4 pb-4">
                <button
                  onClick={handleNewSale}
                  className="w-full py-3 rounded-xl bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Check size={16} /> {t('pos.new_sale')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Waybill Modal */}
      <AnimatePresence>
        {showWaybill && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setShowWaybill(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-card border border-border rounded-2xl z-50 overflow-hidden shadow-2xl"
            >
              <div className="p-5 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-primary" />
                  <div>
                    <h3 className="font-display font-bold">{t('pos.waybill')}</h3>
                    <p className="text-xs text-muted-foreground">Revenue Service Georgia</p>
                  </div>
                </div>
                <button onClick={() => setShowWaybill(false)} className="p-2 rounded-lg hover:bg-muted"><X size={16} /></button>
              </div>
              <div className="p-5 space-y-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2">
                  <AlertCircle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    RS.GE API Integration Placeholder — connect Revenue Service credentials to generate real waybills
                  </p>
                </div>
                {[
                  { label: 'გამგზავნი', value: 'Marte (405123456)' },
                  { label: 'მიმღები', value: '' },
                  { label: 'მიმღების ს/კ', value: '' },
                  { label: 'მიწოდების მისამართი', value: '' },
                  { label: 'ტრანსპორტი', value: '' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
                    <input
                      defaultValue={f.value}
                      className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm"
                    />
                  </div>
                ))}
                <div className="flex gap-2">
                  <button onClick={() => setShowWaybill(false)} className="flex-1 border border-border py-3 rounded-xl font-semibold hover:bg-muted transition-colors">
                    გაუქმება
                  </button>
                  <button className="flex-1 gradient-bg text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <ChevronRight size={16} /> RS.GE-ზე გაგზავნა
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
