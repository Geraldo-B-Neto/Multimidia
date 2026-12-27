import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Footer } from '../components/Footer';
import { CurtainReveal } from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { CATALOG_CATEGORIES, PRODUCTS, STORE_INFO } from '../data/products';
import { CatalogFilterSlug, Product } from '../types';

interface CatalogPageProps {
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
}

type SortKey = 'destaque' | 'menor-preco' | 'maior-preco' | 'az';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function CatalogPage({ cartCount, onOpenCart, onAddToCart }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = (searchParams.get('categoria') || 'todos') as CatalogFilterSlug;
  const validSlugs = new Set(CATALOG_CATEGORIES.map((c) => c.slug));
  const activeCategory: CatalogFilterSlug = validSlugs.has(rawCategory) ? rawCategory : 'todos';

  const [query, setQuery] = useState(searchParams.get('busca') ?? '');
  const [sortBy, setSortBy] = useState<SortKey>(
    (searchParams.get('ordem') as SortKey) || 'destaque'
  );

  const activeCategoryMeta =
    CATALOG_CATEGORIES.find((c) => c.slug === activeCategory) ?? CATALOG_CATEGORIES[0];

  useEffect(() => {
    document.title = `${activeCategoryMeta.title} | Catálogo ${STORE_INFO.fullName}`;
  }, [activeCategoryMeta.title]);

  const updateParams = (updates: { categoria?: CatalogFilterSlug; busca?: string; ordem?: SortKey }) => {
    const next = new URLSearchParams(searchParams);
    const cat = updates.categoria !== undefined ? updates.categoria : activeCategory;
    const search = updates.busca !== undefined ? updates.busca : query;
    const order = updates.ordem !== undefined ? updates.ordem : sortBy;

    if (cat && cat !== 'todos') next.set('categoria', cat);
    else next.delete('categoria');

    if (search.trim()) next.set('busca', search.trim());
    else next.delete('busca');

    if (order && order !== 'destaque') next.set('ordem', order);
    else next.delete('ordem');

    setSearchParams(next, { replace: true });
  };

  const countForCategory = (slug: CatalogFilterSlug) => {
    if (slug === 'todos') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.tags.includes(slug)).length;
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'todos' && !product.tags.includes(activeCategory)) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = normalizeText(
          `${product.name} ${product.shortDescription} ${product.description} ${product.tags.join(' ')}`
        );
        return haystack.includes(normalizedQuery);
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'menor-preco') return a.price - b.price;
      if (sortBy === 'maior-preco') return b.price - a.price;
      if (sortBy === 'az') return a.name.localeCompare(b.name, 'pt-BR');
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name, 'pt-BR');
    });
  }, [activeCategory, query, sortBy]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar cartCount={cartCount} onOpenCart={onOpenCart} showCartButton />

      <main className="mx-auto max-w-7xl px-5 pt-8 lg:px-10 lg:pt-12">
        {/* Breadcrumb */}
        <nav aria-label="Você está em" className="mb-6 flex items-center gap-2 text-xs text-neutral-400">
          <Link to="/" className="transition hover:text-[#FF6B00]">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to="/catalogo"
            className={`transition hover:text-[#FF6B00] ${
              activeCategory === 'todos' ? 'font-semibold text-white' : ''
            }`}
          >
            Catálogo
          </Link>
          {activeCategory !== 'todos' && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-white">{activeCategoryMeta.title}</span>
            </>
          )}
        </nav>

        {/* Catalog Header */}
        <header className="mb-8 border-b border-white/10 pb-8">
          <CurtainReveal immediate>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
              Catálogo ({String(filteredProducts.length).padStart(2, '0')} itens)
            </p>
          </CurtainReveal>
          <CurtainReveal immediate delay={0.08}>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {activeCategoryMeta.title}
            </h1>
          </CurtainReveal>
          <CurtainReveal immediate delay={0.16}>
            <p className="mt-3 max-w-2xl text-sm text-neutral-300 sm:text-base">
              {activeCategoryMeta.subtitle}
            </p>
          </CurtainReveal>
        </header>

        {/* Toolbar: Search + Sort */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateParams({ busca: e.target.value });
              }}
              placeholder="Buscar: fone, smartwatch, carregador, copo..."
              aria-label="Buscar produto no catálogo"
              className="w-full rounded-full bg-white py-3 pl-5 pr-11 text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  updateParams({ busca: '' });
                }}
                aria-label="Limpar busca"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-500 hover:bg-neutral-200 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            )}
          </div>

          <label className="flex items-center gap-3 text-sm text-neutral-300">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Ordenar
            </span>
            <select
              value={sortBy}
              onChange={(e) => {
                const next = e.target.value as SortKey;
                setSortBy(next);
                updateParams({ ordem: next });
              }}
              className="cursor-pointer rounded-full border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-semibold text-white focus:border-[#FF6B00] focus:outline-none"
            >
              <option value="destaque">Destaques primeiro</option>
              <option value="menor-preco">Menor preço</option>
              <option value="maior-preco">Maior preço</option>
              <option value="az">Nome (A–Z)</option>
            </select>
          </label>
        </div>

        {/* Category Filter Chips with counts */}
        <div
          className="no-scrollbar mb-10 flex items-center gap-2.5 overflow-x-auto pb-2"
          aria-label="Filtrar por categoria"
        >
          {CATALOG_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            const count = countForCategory(cat.slug);
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateParams({ categoria: cat.slug })}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
                    : 'border-white/15 bg-[#141414] text-neutral-200 hover:border-[#FF6B00] hover:text-[#FF6B00]'
                }`}
              >
                <span>{cat.title}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive ? 'bg-black/15 text-black' : 'bg-white/10 text-neutral-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#141414] px-6 py-16 text-center">
            <p className="font-display text-xl font-bold text-white">
              Nenhum produto encontrado nesta combinação
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              Limpe a busca ou troque de categoria para visualizar toda a loja.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                updateParams({ categoria: 'todos', busca: '' });
              }}
              className="mt-6 cursor-pointer rounded-full bg-[#FF6B00] px-6 py-3 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
            >
              Ver todos os produtos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                delay={(idx % 4) * 0.05}
              />
            ))}
          </div>
        )}
      </main>

      <FinalCtaSection
        title="Não achou o modelo exato que precisa?"
        subtitle="Temos ainda mais opções na loja física da Av. Faria Pereira, 2211. Mande uma foto ou pergunta no WhatsApp que conferimos no estoque na hora."
      />

      <Footer />
    </div>
  );
}
