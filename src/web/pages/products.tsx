import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useSearch } from 'wouter';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../lib/products';

const sortOptions = [
  { id: 'popular', labelKey: 'products.sort_popular' },
  { id: 'newest', labelKey: 'products.sort_newest' },
  { id: 'price_asc', labelKey: 'products.sort_price_asc' },
  { id: 'price_desc', labelKey: 'products.sort_price_desc' },
];

export default function Products() {
  const { t } = useTranslation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get('category') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [sort, setSort] = useState('popular');
  const [filterOpen, setFilterOpen] = useState(false);

  const brands = [...new Set(products.map(p => p.brand))];

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory) list = list.filter(p => p.category === selectedCategory);
    if (selectedBrand) list = list.filter(p => p.brand === selectedBrand);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sort) {
      case 'price_asc': return list.sort((a, b) => a.price - b.price);
      case 'price_desc': return list.sort((a, b) => b.price - a.price);
      case 'newest': return list.filter(p => p.badge === 'new').concat(list.filter(p => p.badge !== 'new'));
      default: return list.sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [selectedCategory, selectedBrand, priceRange, sort]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 5000]);
  };

  const hasFilters = selectedCategory || selectedBrand || priceRange[1] < 5000;

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs text-primary font-mono font-bold uppercase tracking-widest mb-1">
              {filtered.length} პროდუქტი
            </p>
            <h1 className="font-display font-black text-4xl md:text-5xl">{t('products.title')}</h1>
          </div>
          <div className="flex items-center gap-3">
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors px-3 py-2 rounded-lg border border-border hover:border-destructive/30"
              >
                <X size={12} /> ფილტრის წაშლა
              </button>
            )}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:border-primary/40 text-sm font-medium transition-all md:hidden"
            >
              <SlidersHorizontal size={15} /> {t('products.filter')}
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${filterOpen ? 'block' : 'hidden'} md:block w-full md:w-64 shrink-0 space-y-6`}>
            {/* Category */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-3">
                {t('nav.categories')}
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    !selectedCategory ? 'bg-primary text-white' : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  ყველა
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between ${
                      selectedCategory === cat.id ? 'bg-primary text-white' : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      {t(`categories.${cat.id}`)}
                    </span>
                    <span className="font-mono text-xs opacity-60">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-3">ბრენდი</h3>
              <div className="space-y-1">
                {brands.map(brand => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedBrand === brand ? 'bg-primary text-white' : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-3">ფასი</h3>
              <input
                type="range"
                min={0}
                max={5000}
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs font-mono text-muted-foreground mt-1">
                <span>0 ₾</span>
                <span>{priceRange[1].toLocaleString()} ₾</span>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                <span className="font-mono font-bold text-foreground">{filtered.length}</span> შედეგი
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground hidden sm:block">{t('products.sort')}:</span>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    className="appearance-none bg-card border border-border rounded-xl px-4 py-2 pr-8 text-sm font-medium focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {sortOptions.map(o => (
                      <option key={o.id} value={o.id}>{t(o.labelKey)}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="text-6xl">🔍</div>
                <p className="font-display font-bold text-xl">პროდუქტი ვერ მოიძებნა</p>
                <button onClick={clearFilters} className="text-sm text-primary hover:underline">ფილტრის წაშლა</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
