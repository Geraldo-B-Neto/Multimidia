import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { formatBRL } from '../data/products';
import { Product } from '../types';
import { CurtainReveal } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  delay?: number;
}

export function ProductCard({ product, onAddToCart, delay = 0 }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <CurtainReveal delay={delay} distance={32} className="h-full">
      <article className="hang-tag-card group flex h-full flex-col bg-white text-black shadow-lg transition-transform duration-300 hover:-translate-y-1.5">
        {/* Physical hang-tag top punch hole */}
        <div className="flex justify-center pb-2 pt-2.5 sm:pb-2.5 sm:pt-3">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A] sm:h-3.5 sm:w-3.5" />
        </div>

        {/* Square product photo area linking directly to dedicated Product Page */}
        <Link
          to={`/produto/${product.slug}`}
          className="relative mx-2.5 block aspect-square overflow-hidden bg-[#E5E5E5] sm:mx-3.5"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          {product.badge && (
            <span
              className={`absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:text-[11px] ${
                product.badge === 'Oferta'
                  ? 'bg-[#FF6B00] text-black'
                  : 'bg-[#0A0A0A] text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
        </Link>

        {/* Product info & action */}
        <div className="flex flex-1 flex-col justify-between px-2.5 pb-3 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3.5">
          <div>
            <Link
              to={`/produto/${product.slug}`}
              className="line-clamp-2 min-h-[2.25rem] block text-xs font-semibold leading-snug text-neutral-700 transition hover:text-black sm:min-h-[2.5rem] sm:text-sm"
            >
              {product.name}
            </Link>

            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:mt-1.5">
              <span className="font-display text-base font-extrabold tracking-tight text-black sm:text-2xl">
                {formatBRL(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] font-medium text-neutral-400 line-through sm:text-xs">
                  {formatBRL(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3 flex w-full cursor-pointer items-center justify-center gap-1 rounded-full py-2 font-display text-xs font-bold transition sm:mt-4 sm:gap-1.5 sm:py-2.5 sm:text-sm ${
              justAdded
                ? 'bg-[#FF6B00] text-black'
                : 'bg-[#0A0A0A] text-white hover:bg-[#FF6B00] hover:text-black'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5] sm:h-4 sm:w-4" />
                <span>Adicionado</span>
              </>
            ) : (
              <span>Adicionar</span>
            )}
          </button>
        </div>
      </article>
    </CurtainReveal>
  );
}
