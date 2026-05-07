import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, Filter, ChevronDown, Eye, FileText, Truck } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

const ordersData = [
  { id: '#ORD-1042', customer: 'გიორგი ბერიძე', email: 'giorgi@example.com', products: ['iPhone 15 Pro'], total: 3299, status: 'delivered', date: '2025-05-07', payment: 'BOG' },
  { id: '#ORD-1041', customer: 'ნინო ქებურია', email: 'nino@example.com', products: ['Sony WH-1000XM5'], total: 1199, status: 'processing', date: '2025-05-06', payment: 'Stripe' },
  { id: '#ORD-1040', customer: 'დავით მამულია', email: 'davit@example.com', products: ['JBL Charge 5'], total: 649, status: 'shipped', date: '2025-05-06', payment: 'TBC' },
  { id: '#ORD-1039', customer: 'მარიამ გელაშვილი', email: 'mariam@example.com', products: ['AirPods Pro 2'], total: 999, status: 'pending', date: '2025-05-05', payment: 'BOG' },
  { id: '#ORD-1038', customer: 'ლუკა სვანიძე', email: 'luka@example.com', products: ['iPad Pro M4'], total: 2899, status: 'delivered', date: '2025-05-05', payment: 'Stripe' },
  { id: '#ORD-1037', customer: 'ანა კვარაცხელია', email: 'ana@example.com', products: ['Apple Watch Ultra 2'], total: 2699, status: 'processing', date: '2025-05-04', payment: 'TBC' },
  { id: '#ORD-1036', customer: 'სანდრო ჯანელიძე', email: 'sandro@example.com', products: ['Samsung S24 Ultra'], total: 3799, status: 'cancelled', date: '2025-05-04', payment: 'Stripe' },
  { id: '#ORD-1035', customer: 'ნათია ლომიძე', email: 'natia@example.com', products: ['Bose SoundLink Max'], total: 1299, status: 'delivered', date: '2025-05-03', payment: 'BOG' },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  delivered: { label: 'მიტანილი', color: 'bg-emerald-500/10 text-emerald-500' },
  processing: { label: 'მუშავდება', color: 'bg-blue-500/10 text-blue-500' },
  shipped: { label: 'გაგზავნილი', color: 'bg-violet-500/10 text-violet-500' },
  pending: { label: 'მოლოდინი', color: 'bg-amber-500/10 text-amber-500' },
  cancelled: { label: 'გაუქმებული', color: 'bg-destructive/10 text-destructive' },
};

export default function Orders() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = ordersData.filter(o =>
    (o.customer.toLowerCase().includes(query.toLowerCase()) ||
     o.id.toLowerCase().includes(query.toLowerCase())) &&
    (statusFilter ? o.status === statusFilter : true)
  );

  return (
    <AdminLayout title={t('admin.orders')} subtitle={`${ordersData.length} შეკვეთა სულ`}>
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {['ყველა', ...Object.keys(statusConfig)].map((s, i) => {
          const count = s === 'ყველა' ? ordersData.length : ordersData.filter(o => o.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s === 'ყველა' ? '' : s)}
              className={`p-3 rounded-xl border text-center transition-all ${
                (s === 'ყველა' && !statusFilter) || statusFilter === s
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              <p className="font-display font-black text-xl">{count}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {s === 'ყველა' ? 'სულ' : statusConfig[s]?.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ID ან მომხმარებლის სახელი..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:outline-none text-sm"
          />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="appearance-none bg-card border border-border rounded-xl px-4 py-2.5 pr-8 text-sm font-medium focus:outline-none focus:border-primary"
          >
            <option value="">ყველა სტატუსი</option>
            {Object.entries(statusConfig).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                {['შეკვეთა', 'მომხმარებელი', 'პროდუქტი', 'ჯამი', 'გადახდა', 'სტატუსი', 'თარიღი', ''].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                >
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs font-bold text-primary">{order.id}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-muted-foreground">{order.products.join(', ')}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-mono font-bold text-sm">{order.total.toLocaleString()} ₾</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted">{order.payment}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusConfig[order.status]?.color}`}>
                      {statusConfig[order.status]?.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs text-muted-foreground">{order.date}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground" title="ნახვა">
                        <Eye size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground" title="ზედნადები">
                        <Truck size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground" title="ინვოისი">
                        <FileText size={13} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
