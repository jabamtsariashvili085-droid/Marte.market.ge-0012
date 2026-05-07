import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, CreditCard, Building2, Wallet, FileText, Calculator, RefreshCw } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AdminLayout title="პარამეტრები" subtitle="სისტემის კონფიგურაცია">
      <div className="max-w-3xl space-y-6">
        {/* Store Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">მაღაზიის ინფორმაცია</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'სახელი', value: 'Marte' },
              { label: 'ტელეფონი', value: '0322 12 12 12' },
              { label: 'ელ-ფოსტა', value: 'info@marte.ge' },
              { label: 'მისამართი', value: 'თბილისი, ქართველთა ქ. 4' },
              { label: 'საიდ. კოდი', value: '405123456' },
              { label: 'დღგ', value: '18%' },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
                <input
                  defaultValue={f.value}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">გადახდის სისტემები</h3>
          <div className="space-y-4">
            {[
              { icon: CreditCard, name: 'Stripe', key: 'sk_live_...', color: 'text-blue-500', enabled: true },
              { icon: Building2, name: 'Bank of Georgia (BOG)', key: 'BOG_API_KEY=...', color: 'text-red-500', enabled: true },
              { icon: Wallet, name: 'TBC Bank', key: 'TBC_CLIENT_ID=...', color: 'text-green-500', enabled: false },
            ].map(pm => (
              <div key={pm.name} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border">
                <pm.icon size={20} className={pm.color} />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{pm.name}</p>
                  <input
                    defaultValue={pm.key}
                    placeholder={`${pm.name} API Key`}
                    className="mt-1 w-full bg-transparent text-xs font-mono text-muted-foreground focus:outline-none"
                    type="password"
                  />
                </div>
                <div className={`w-10 h-6 rounded-full transition-colors cursor-pointer ${pm.enabled ? 'gradient-bg' : 'bg-muted'} relative`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${pm.enabled ? 'left-5' : 'left-1'}`} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            Integration placeholders — add real credentials to activate live payments
          </p>
        </motion.div>

        {/* Georgian Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">ლოკალური ინტეგრაციები</h3>
          <div className="space-y-3">
            {[
              {
                icon: FileText, name: 'RS.GE — სატრანსპორტო ზედნადები',
                desc: 'Revenue Service waybill generation API', status: 'placeholder', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
              },
              {
                icon: Calculator, name: 'FINA — ბუღალტრული სინქრონიზაცია',
                desc: 'Sync sales, invoices and VAT reports to FINA', status: 'placeholder', color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
              },
              {
                icon: RefreshCw, name: 'ORIS — ბუღალტრული სინქრონიზაცია',
                desc: 'Sync with ORIS accounting software', status: 'placeholder', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              },
            ].map(item => (
              <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-border">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                  <input
                    placeholder="API Endpoint / Key"
                    className="mt-2 w-full px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-mono focus:outline-none focus:border-primary"
                  />
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold shrink-0">
                  Placeholder
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fiscal Receipt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">ფისკალური პრინტერი</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'პრინტერის მოდელი', value: 'Datecs FP-700' },
              { label: 'COM პორტი', value: 'COM3' },
              { label: 'სიჩქარე (baud)', value: '9600' },
              { label: 'კოდი', value: 'CP1251' },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
                <input
                  defaultValue={f.value}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm font-mono"
                />
              </div>
            ))}
          </div>
        </motion.div>

        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            saved ? 'bg-emerald-500 text-white' : 'gradient-bg text-white hover:opacity-90'
          }`}
        >
          {saved ? '✓ შენახულია!' : <><Save size={18} /> პარამეტრების შენახვა</>}
        </button>
      </div>
    </AdminLayout>
  );
}
