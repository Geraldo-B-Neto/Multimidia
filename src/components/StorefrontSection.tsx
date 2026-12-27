import { Link } from 'react-router-dom';
import { Search, ShoppingBag, X } from 'lucide-react';
import { STOREFRONT_CHIPS, STORE_INFO } from '../data/products';
import { CatalogFilterSlug } from '../types';
import { CurtainReveal, ParallaxLayer } from './MotionPrimitives';

interface StorefrontSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CatalogFilterSlug | null;
  onSelectCategory: (slug: CatalogFilterSlug | null) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function StorefrontSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
}: StorefrontSectionProps) {
  const handleCategoryClick = (slug: CatalogFilterSlug) => {
    const next = selectedCategory === slug ? null : slug;
    onSelectCategory(next);
    const vitrineEl = document.getElementById('vitrine');
    if (vitrineEl && next) {
      vitrineEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="loja" className="bg-[#0A0A0A] pt-8 md:pt-12">
      {/* Sticky Storefront Bar (segundaSecaoDesktop.png & segundaSecao.png) */}
      <div className="sticky top-0 z-30 border-y border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 py-4 lg:px-10">
          {/* Desktop Store Bar */}
          <div className="hidden items-center justify-between gap-6 md:flex">
            <Link
              to="/"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              {STORE_INFO.name}
            </Link>

            <div className="relative w-full max-w-md">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você procura?"
                aria-label="O que você procura?"
                className="w-full rounded-full bg-white py-2.5 pl-5 pr-11 text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-500 hover:bg-neutral-200 hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
            >
              <ShoppingBag className="h-4 w-4 stroke-[2.25]" />
              <span>Carrinho ({cartCount})</span>
            </button>
          </div>

          {/* Mobile Store Bar */}
          <div className="flex flex-col gap-3.5 md:hidden">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/"
                className="font-display text-xl font-extrabold tracking-tight text-white"
              >
                {STORE_INFO.name}
              </Link>
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-4 py-2 font-display text-sm font-extrabold text-black"
              >
                <span>Carrinho ({cartCount})</span>
              </button>
            </div>

            <div className="relative w-full">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você procura?"
                aria-label="O que você procura?"
                className="w-full rounded-full bg-white py-3 pl-5 pr-11 text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-500"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="no-scrollbar mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 md:justify-center">
            {STOREFRONT_CHIPS.map((chip) => {
              const isActive = selectedCategory === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => handleCategoryClick(chip.slug)}
                  className={`shrink-0 cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
                      : 'border-neutral-700 bg-transparent text-neutral-100 hover:border-[#FF6B00] hover:text-[#FF6B00]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Orange Promo Banner with CurtainReveal + Parallax */}
      <div className="mx-auto max-w-7xl px-5 pt-6 lg:px-10 lg:pt-8">
        <div className="overflow-hidden rounded-2xl bg-[#FF6B00] p-6 sm:p-8 md:rounded-3xl lg:p-12">
          <div className="grid items-center gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <CurtainReveal>
                <h2 className="font-display text-[2rem] font-extrabold leading-[1.06] tracking-tight text-black sm:text-4xl lg:text-[2.85rem]">
                  Tudo em acessórios, presentes e utilidades
                </h2>
              </CurtainReveal>
              <CurtainReveal delay={0.14}>
                <Link
                  to="/catalogo"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0A0A0A] px-7 py-3.5 font-display text-sm font-bold text-white transition hover:bg-neutral-800"
                >
                  Comprar agora
                </Link>
              </CurtainReveal>
            </div>

            <div className="md:col-span-7">
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#222222] shadow-lg md:rounded-2xl">
                <ParallaxLayer offset={20} scaleRange={[1.12, 1.08]} className="h-full w-full">
                  <img
                    src="/images/banner-showcase.jpg"
                    alt="Seleção de acessórios eletrônicos, fones, smartwatch e carregadores Multimídia"
                    className="h-full w-full object-cover"
                  />
                </ParallaxLayer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
