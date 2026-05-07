import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Eye } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

const weekData = [12, 19, 8, 24, 31, 28, 35];
const days = ['ორ', 'სა', 'ოთ', 'ხუ', 'პა', 'შა', 'კვ'];
const maxWeek = Math.max(...weekData);

const categoryRevenue = [
  { name: 'ტელეფონები', value: 42300, percent: 50, color: 'bg-indigo-500' },
  { name: 'ყურსასმენები', value: 18700, percent: 22, color: 'bg-violet-500' },
  { name: 'ტაბლეტები', value: 12900, percent: 15, color: 'bg-emerald-500' },
  { name: 'დინამიკები', value: 7500, percent: 9, color: 'bg-amber-500' },
  { name: 'სხვა', value: 2920, percent: 4, color: 'bg-rose-500' },
];

const topBrands = [
  { name: 'Apple', sales: 145, revenue: 38500, growth: 12.3 },
  { name: 'Samsung', sales: 89, revenue: 22100, growth: 8.7 },
  { name: 'Sony', sales: 62, revenue: 15400, growth: -2.1 },
  { name: 'JBL', sales: 98, revenue: 8900, growth: 18.5 },
  { name: 'Bose', sales: 31, revenue: 7200, growth: 5.2 },
];

export default function Analytics() {
  const { t } = useTranslation();

  return (
    <AdminLayout title={t('admin.analytics')} subtitle="მონაცემები 2025 წელი">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: DollarSign, label: 'შემოსავალი (თვე)', value: '12,840 ₾', change: '+18.4%', up: true },
          { icon: ShoppingCart, label: 'კონვერსია', value: '3.8%', change: '+0.6%', up: true },
          { icon: Users, label: 'ახ. მომხმ.', value: '284', change: '+32%', up: true },
          { icon: Eye, label: 'ვიზიტი', value: '14,230', change: '-5.2%', up: false },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                <kpi.icon size={16} className="text-primary" />
              </div>
              <span className={`text-xs font-mono font-bold flex items-center gap-0.5 ${kpi.up ? 'text-emerald-500' : 'text-destructive'}`}>
                {kpi.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {kpi.change}
              </span>
            </div>
            <p className="font-display font-black text-xl">{kpi.value}</p>
            <p className="text-xs text-muted-foreground">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Weekly Sales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-1">კვირის გაყიდვები</h3>
          <p className="text-xs text-muted-foreground mb-6">გასული 7 დღე</p>
          <div className="flex items-end gap-3 h-36">
            {weekData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-mono text-muted-foreground">{val}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(val / maxWeek) * 100}%` }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
                  className={`w-full rounded-t-lg ${i === weekData.length - 1 ? 'gradient-bg' : 'bg-primary/25 hover:bg-primary/40 transition-colors'}`}
                />
                <span className="text-[10px] font-mono text-muted-foreground">{days[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-6">კატეგორიის გაყიდვები</h3>
          <div className="space-y-4">
            {categoryRevenue.map((cat, i) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium">{cat.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">{cat.value.toLocaleString()} ₾</span>
                    <span className="font-mono font-bold text-xs w-8 text-right">{cat.percent}%</span>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percent}%` }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                    className={`h-full rounded-full ${cat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Brands */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-border">
          <h3 className="font-display font-bold text-lg">ბრენდების ანალიტიკა</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                {['ბრენდი', 'გაყიდვები', 'შემოსავალი', 'ზრდა'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topBrands.map((brand, i) => (
                <tr key={brand.name} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xs">{brand.name[0]}</span>
                      </div>
                      <span className="font-semibold text-sm">{brand.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-sm">{brand.sales}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-sm">{brand.revenue.toLocaleString()} ₾</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 font-mono font-bold text-sm ${brand.growth >= 0 ? 'text-emerald-500' : 'text-destructive'}`}>
                      {brand.growth >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                      {Math.abs(brand.growth)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
