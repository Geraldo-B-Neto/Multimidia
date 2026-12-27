import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { CATALOG_CATEGORIES } from '../data/products';
import { CatalogFilterSlug, Product } from '../types';
import { CurtainReveal } from './MotionPrimitives';
import { ProductCard } from './ProductCard';

interface ShowcaseGridProps {
  products: Product[];
  selectedCategory: CatalogFilterSlug | null;
  searchQuery: string;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
}

export function ShowcaseGrid({
  products,
  selectedCategory,
  searchQuery,
  onResetFilters,
  onAddToCart,
}: ShowcaseGridProps) {
  const hasActiveFilter = Boolean(selectedCategory || searchQuery.trim());
  const visibleProducts = hasActiveFilter ? products : products.slice(0, 8);

  const activeCategoryTitle = selectedCategory
    ? CATALOG_CATEGORIES.find((c) => c.slug === selectedCategory)?.title ?? selectedCategory
    : null;

  return (
    <section id="vitrine" className="mx-auto max-w-7xl px-5 pt-14 lg:px-10 lg:pt-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <CurtainReveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Na vitrine
            </h2>
          </CurtainReveal>

          {activeCategoryTitle && (
            <span className="rounded-full bg-[#FF6B00]/15 px-3.5 py-1 text-xs font-semibold text-[#FF6B00] ring-1 ring-[#FF6B00]/40">
              {activeCategoryTitle}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-700 px-4 py-1.5 text-xs font-semibold text-neutral-300 transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpar filtro
            </button>
          )}

          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#FF6B00] transition hover:text-[#FF7E21]"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#141414] px-6 py-14 text-center">
          <p className="font-display text-lg font-bold text-white">
            Nenhum produto encontrado para "{searchQuery}"
          </p>
          <p className="mt-1.5 text-sm text-neutral-400">
            Tente outro termo ou acesse o catálogo completo para explorar todas as categorias.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-full bg-[#FF6B00] px-6 py-2.5 font-display text-sm font-bold text-black transition hover:bg-[#FF7E21]"
            >
              Mostrar todos os produtos
            </button>
            <Link
              to="/catalogo"
              className="rounded-full border border-white/15 px-6 py-2.5 font-display text-sm font-bold text-white transition hover:border-[#FF6B00]"
            >
              Ir para o catálogo
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {visibleProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              delay={(index % 4) * 0.06}
            />
          ))}
        </div>
      )}
    </section>
  );
}
