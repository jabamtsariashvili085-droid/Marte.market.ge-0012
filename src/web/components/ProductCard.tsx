import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product, useCartStore } from '../lib/store';
import { Link } from 'wouter';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { t } = useTranslation();
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/product/${product.id}`}>
        <div className="bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.badge && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${
                  product.badge === 'new' ? 'bg-emerald-500 text-white' :
                  product.badge === 'sale' ? 'gradient-bg text-white' :
                  'bg-amber-500 text-white'
                }`}>
                  {product.badge === 'new' ? t('products.new') :
                   product.badge === 'sale' ? t('products.sale') :
                   t('products.popular')}
                </span>
              )}
              {discount && (
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-destructive text-white">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
            >
              <Heart
                size={14}
                className={liked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}
              />
            </button>

            {/* Out of stock overlay */}
            {!product.inStock && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                <span className="font-semibold text-sm text-muted-foreground">{t('products.out_of_stock')}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{product.brand}</p>
                <h3 className="font-display font-bold text-sm leading-tight mt-0.5 line-clamp-2">{product.name}</h3>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className={i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-muted'}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-mono">({product.reviewCount})</span>
            </div>

            {/* Price + Add */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-display font-black text-lg">{product.price.toLocaleString()} ₾</span>
                {product.originalPrice && (
                  <span className="text-xs text-muted-foreground line-through ml-2 font-mono">
                    {product.originalPrice.toLocaleString()} ₾
                  </span>
                )}
              </div>
              {product.inStock && (
                <motion.button
                  onClick={handleAdd}
                  whileTap={{ scale: 0.9 }}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    added ? 'bg-emerald-500 text-white' : 'gradient-bg text-white hover:opacity-90'
                  }`}
                >
                  {added ? '✓' : <ShoppingCart size={15} />}
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
