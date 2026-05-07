import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus, Search, Edit3, Trash2, Package, AlertTriangle, X, Save } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { products as initialProducts } from '../../lib/products';
import type { Product } from '../../lib/store';

export default function Inventory() {
  const { t } = useTranslation();
  const [prods, setProds] = useState(initialProducts);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = prods.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase()) ||
    p.sku.toLowerCase().includes(query.toLowerCase())
  );

  const lowStock = prods.filter(p => p.stockCount < 10 && p.inStock);

  const handleDelete = (id: string) => {
    setProds(prev => prev.filter(p => p.id !== id));
    setConfirmDelete(null);
  };

  return (
    <AdminLayout title={t('admin.inventory')} subtitle={`${prods.length} პროდუქტი`}>
      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3"
        >
          <AlertTriangle size={16} className="text-amber-500 shrink-0" />
          <p className="text-sm text-amber-600 dark:text-amber-400">
            <strong>{lowStock.length}</strong> პროდუქტს ამოიწურება მარაგი: {lowStock.map(p => p.name).join(', ')}
          </p>
        </motion.div>
      )}

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="პროდუქტის ძებნა, SKU..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:outline-none text-sm"
          />
        </div>
        <button
          onClick={() => { setEditingProduct(null); setModalOpen(true); }}
          className="gradient-bg text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
        >
          <Plus size={16} /> {t('admin.add_product')}
        </button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                {['პროდუქტი', 'SKU', 'კატეგორია', 'ფასი', 'მარაგი', 'სტატუსი', ''].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-semibold">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className="font-mono text-xs text-muted-foreground">{p.sku}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-muted font-medium">
                      {t(`categories.${p.category}`)}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div>
                      <p className="font-mono font-bold text-sm">{p.price.toLocaleString()} ₾</p>
                      {p.originalPrice && (
                        <p className="font-mono text-xs text-muted-foreground line-through">{p.originalPrice.toLocaleString()} ₾</p>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono font-bold text-sm ${p.stockCount < 10 ? 'text-amber-500' : 'text-foreground'}`}>
                        {p.stockCount}
                      </span>
                      {p.stockCount < 10 && <AlertTriangle size={12} className="text-amber-500" />}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      p.inStock ? 'bg-emerald-500/10 text-emerald-500' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {p.inStock ? t('products.in_stock') : t('products.out_of_stock')}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => { setEditingProduct(p); setModalOpen(true); }}
                        className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(p.id)}
                        className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-2xl mx-auto bg-card border border-border rounded-2xl z-50 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="font-display font-bold text-lg">
                  {editingProduct ? t('admin.edit_product') : t('admin.add_product')}
                </h2>
                <button onClick={() => setModalOpen(false)} className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
                {[
                  { label: 'სახელი', key: 'name' },
                  { label: 'ბრენდი', key: 'brand' },
                  { label: 'ფასი (₾)', key: 'price' },
                  { label: 'SKU', key: 'sku' },
                  { label: 'ბარკოდი', key: 'barcode' },
                  { label: 'მარაგი', key: 'stockCount' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">{f.label}</label>
                    <input
                      defaultValue={editingProduct ? String(editingProduct[f.key as keyof Product] || '') : ''}
                      className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm"
                    />
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">აღწერა (KA)</label>
                  <textarea
                    rows={3}
                    defaultValue={editingProduct?.descriptionKa || ''}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm resize-none"
                  />
                </div>
              </div>
              <div className="flex gap-3 p-6 border-t border-border">
                <button onClick={() => setModalOpen(false)} className="flex-1 border border-border py-3 rounded-xl font-semibold hover:bg-muted transition-colors">
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 gradient-bg text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Save size={16} /> {t('common.save')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {confirmDelete && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setConfirmDelete(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-sm mx-auto bg-card border border-border rounded-2xl z-50 p-6 text-center shadow-2xl"
            >
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={20} className="text-destructive" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">პროდუქტის წაშლა</h3>
              <p className="text-sm text-muted-foreground mb-6">ეს მოქმედება შეუქცევადია.</p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmDelete(null)} className="flex-1 border border-border py-3 rounded-xl font-semibold hover:bg-muted transition-colors">
                  {t('common.cancel')}
                </button>
                <button onClick={() => handleDelete(confirmDelete)} className="flex-1 bg-destructive text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
                  წაშლა
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
