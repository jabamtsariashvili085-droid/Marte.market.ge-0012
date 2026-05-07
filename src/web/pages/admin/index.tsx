import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  TrendingUp, ShoppingBag, Package, Users,
  ArrowUpRight, ArrowDownRight, DollarSign, Activity
} from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { products } from '../../lib/products';

const stats = [
  { icon: DollarSign, label: 'admin.total_sales', value: '84,320 ₾', change: '+12.5%', up: true, color: 'bg-indigo-500/10 text-indigo-500' },
  { icon: ShoppingBag, label: 'admin.total_orders', value: '234', change: '+8.2%', up: true, color: 'bg-violet-500/10 text-violet-500' },
  { icon: Package, label: 'admin.total_products', value: String(products.length), change: '+2', up: true, color: 'bg-emerald-500/10 text-emerald-500' },
  { icon: Users, label: 'admin.total_customers', value: '1,840', change: '-3.1%', up: false, color: 'bg-amber-500/10 text-amber-500' },
];

const recentOrders = [
  { id: '#ORD-1042', customer: 'გიორგი ბერიძე', product: 'iPhone 15 Pro', total: '3,299 ₾', status: 'delivered' },
  { id: '#ORD-1041', customer: 'ნინო ქებურია', product: 'Sony WH-1000XM5', total: '1,199 ₾', status: 'processing' },
  { id: '#ORD-1040', customer: 'დავით მამულია', product: 'JBL Charge 5', total: '649 ₾', status: 'shipped' },
  { id: '#ORD-1039', customer: 'მარიამ გელაშვილი', product: 'AirPods Pro 2', total: '999 ₾', status: 'pending' },
  { id: '#ORD-1038', customer: 'ლუკა სვანიძე', product: 'iPad Pro M4', total: '2,899 ₾', status: 'delivered' },
];

const statusColors: Record<string, string> = {
  delivered: 'bg-emerald-500/10 text-emerald-500',
  processing: 'bg-blue-500/10 text-blue-500',
  shipped: 'bg-violet-500/10 text-violet-500',
  pending: 'bg-amber-500/10 text-amber-500',
};

const statusLabels: Record<string, string> = {
  delivered: 'მიტანილი',
  processing: 'მუშავდება',
  shipped: 'გაგზავნილი',
  pending: 'მოლოდინი',
};

// Simple bar chart using CSS
const chartData = [45, 68, 52, 78, 89, 72, 95, 83, 71, 88, 94, 100];
const months = ['ი', 'თ', 'მ', 'ა', 'მ', 'ი', 'ი', 'ა', 'ს', 'ო', 'ნ', 'დ'];

export default function AdminOverview() {
  const { t } = useTranslation();

  return (
    <AdminLayout title={t('admin.overview')} subtitle="მოგესალმებათ, Admin!">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={18} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-mono font-bold ${stat.up ? 'text-emerald-500' : 'text-destructive'}`}>
                {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </span>
            </div>
            <p className="font-display font-black text-2xl">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{t(stat.label)}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr,320px] gap-6 mb-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-lg">{t('admin.revenue')}</h3>
              <p className="text-xs text-muted-foreground">2025 წელი</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-500 text-sm font-bold">
              <TrendingUp size={16} /> +24.5%
            </div>
          </div>
          <div className="flex items-end gap-2 h-40">
            {chartData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.5 }}
                  className={`w-full rounded-t-md transition-colors ${
                    i === 11 ? 'gradient-bg' : 'bg-primary/20 hover:bg-primary/40'
                  }`}
                />
                <span className="text-[10px] font-mono text-muted-foreground">{months[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">ტოპ პროდუქტები</h3>
          <div className="space-y-3">
            {products.slice(0, 5).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 text-xs font-mono text-muted-foreground font-bold">{i + 1}</span>
                <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.brand}</p>
                </div>
                <span className="text-xs font-mono font-bold text-primary">{p.price.toLocaleString()} ₾</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="font-display font-bold text-lg">{t('admin.recent_orders')}</h3>
          <button className="text-xs text-primary hover:underline">{t('common.view_all')}</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                {['ID', 'მომხმარებელი', 'პროდუქტი', 'ჯამი', 'სტატუსი', ''].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold text-primary">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium">{order.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{order.product}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-sm">{order.total}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-xs text-muted-foreground hover:text-primary transition-colors">
                      <Activity size={14} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
