import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, X, TrendingUp, ArrowRight } from 'lucide-react';
import { useUIStore } from '../lib/store';
import { searchProducts, products } from '../lib/products';
import { Link } from 'wouter';

export default function SearchOverlay() {
  const { t } = useTranslation();
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const results = query.length > 1 ? searchProducts(query) : [];
  const trending = products.filter(p => p.badge === 'popular').slice(0, 4);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [searchOpen]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false);
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [setSearchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/95 backdrop-blur-xl z-50 flex flex-col"
        >
          <div className="max-w-2xl mx-auto w-full px-4 pt-20">
            {/* Search Input */}
            <div className="flex items-center gap-4 pb-4 border-b border-border">
              <Search size={22} className="text-primary shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={t('nav.search')}
                className="flex-1 bg-transparent text-2xl font-display font-bold outline-none placeholder:text-muted-foreground/50"
              />
              <button onClick={() => setSearchOpen(false)} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Results */}
            <div className="mt-6 space-y-2 max-h-[60vh] overflow-y-auto scrollbar-hide">
              {query.length > 1 ? (
                results.length > 0 ? (
                  <>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-4">
                      {results.length} შედეგი
                    </p>
                    {results.map(p => (
                      <Link key={p.id} href={`/product/${p.id}`}>
                        <div
                          onClick={() => { setSearchOpen(false); setQuery(''); }}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-card border border-transparent hover:border-border transition-all cursor-pointer group"
                        >
                          <img src={p.image} alt={p.name} className="w-14 h-14 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="font-semibold text-sm">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{p.brand}</p>
                          </div>
                          <p className="font-mono font-bold text-primary">{p.price.toLocaleString()} ₾</p>
                          <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </>
                ) : (
                  <p className="text-center text-muted-foreground py-12 font-medium">
                    "{query}" — შედეგი არ მოიძებნა
                  </p>
                )
              ) : (
                <>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-4 flex items-center gap-2">
                    <TrendingUp size={12} /> პოპულარული
                  </p>
                  {trending.map(p => (
                    <Link key={p.id} href={`/product/${p.id}`}>
                      <div
                        onClick={() => { setSearchOpen(false); setQuery(''); }}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-card border border-transparent hover:border-border transition-all cursor-pointer group"
                      >
                        <img src={p.image} alt={p.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.brand}</p>
                        </div>
                        <p className="font-mono font-bold text-primary">{p.price.toLocaleString()} ₾</p>
                        <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </Link>
                  ))}
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
