import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Footer } from '../components/Footer';
import { CurtainReveal, ParallaxLayer } from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, STORE_INFO, buildWhatsAppUrl, formatBRL } from '../data/products';
import { Product } from '../types';

interface ProductPageProps {
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product, quantity?: number, variant?: string | null) => void;
}

export function ProductPage({ cartCount, onOpenCart, onAddToCart }: ProductPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedVariant, setSelectedVariant] = useState<string | null>(
    product?.options?.values?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariant(product?.options?.values?.[0] ?? null);
    setQuantity(1);
    setActiveImageIdx(0);
    setJustAdded(false);
    if (product) {
      document.title = `${product.name} | ${STORE_INFO.fullName}`;
    } else {
      document.title = `Produto não encontrado | ${STORE_INFO.fullName}`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white">
        <Navbar cartCount={cartCount} onOpenCart={onOpenCart} showCartButton />
        <main className="mx-auto max-w-3xl px-5 py-24 text-center">
          <h1 className="font-display text-3xl font-extrabold">Produto não encontrado</h1>
          <p className="mt-3 text-neutral-400">
            Este item pode ter sido atualizado ou movido no catálogo.
          </p>
          <Link
            to="/catalogo"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 font-display text-sm font-extrabold text-black"
          >
            Ir para o catálogo
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const categorySlug =
    product.category === 'Acessórios'
      ? 'acessorios'
      : product.category === 'Presentes'
        ? 'presentes'
        : product.category === 'Utilidades'
          ? 'utilidades'
          : 'ofertas';

  const relatedProducts = [
    ...PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.category !== product.category && p.featured
    ),
  ].slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const whatsappAskUrl = buildWhatsAppUrl(
    `Olá! Gostaria de tirar uma dúvida sobre o produto *${product.name}*${
      selectedVariant ? ` (${selectedVariant})` : ''
    } — ${formatBRL(product.price)}.`
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar cartCount={cartCount} onOpenCart={onOpenCart} showCartButton />

      <main>
        {/* Product Top Grid (Distributing info identically to reference ProductPage) */}
        <section
          aria-labelledby="product-title"
          className="mx-auto max-w-7xl px-5 pt-8 lg:px-10 lg:pt-12"
        >
          {/* Breadcrumbs */}
          <nav
            aria-label="Você está em"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-neutral-400"
          >
            <Link to="/" className="transition hover:text-[#FF6B00]">
              Início
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/catalogo" className="transition hover:text-[#FF6B00]">
              Catálogo
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to={`/catalogo?categoria=${categorySlug}`}
              className="transition hover:text-[#FF6B00]"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white" aria-current="page">
              {product.name}
            </span>
          </nav>

          {/* 2-Column Gallery + Purchase Info */}
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Gallery Column */}
            <div className="lg:col-span-6">
              <CurtainReveal immediate bleed={false}>
                <div className="overflow-hidden rounded-3xl bg-[#E5E5E5] ring-1 ring-white/10">
                  <ParallaxLayer offset={14} scaleRange={[1.08, 1.04]}>
                    <img
                      src={gallery[activeImageIdx]}
                      alt={product.name}
                      className="aspect-square w-full object-cover"
                    />
                  </ParallaxLayer>
                </div>
              </CurtainReveal>

              {gallery.length > 1 && (
                <ul
                  aria-label="Imagens do produto"
                  className="mt-4 flex items-center gap-3"
                >
                  {gallery.map((imgSrc, idx) => (
                    <li key={imgSrc}>
                      <button
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`Ver imagem ${idx + 1}`}
                        aria-pressed={idx === activeImageIdx}
                        className={`h-20 w-20 cursor-pointer overflow-hidden rounded-xl bg-[#E5E5E5] transition ${
                          idx === activeImageIdx
                            ? 'ring-2 ring-[#FF6B00]'
                            : 'opacity-65 ring-1 ring-white/15 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Right Info & Purchase Column */}
            <div className="lg:col-span-6">
              <CurtainReveal immediate delay={0.05}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="rounded-full bg-[#FF6B00] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-black">
                      {product.badge}
                    </span>
                  )}
                </div>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.12}>
                <h1
                  id="product-title"
                  className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
                >
                  {product.name}
                </h1>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.18}>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-extrabold text-[#FF6B00]">
                    {formatBRL(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base font-medium text-neutral-500 line-through">
                      {formatBRL(product.originalPrice)}
                    </span>
                  )}
                </div>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.24}>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {product.shortDescription}
                </p>
              </CurtainReveal>

              {/* Buy Box */}
              <CurtainReveal immediate delay={0.3}>
                <div className="mt-7 space-y-6 rounded-3xl border border-white/10 bg-[#141414] p-6">
                  {/* Options / Variants */}
                  {product.options && (
                    <fieldset>
                      <legend className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        {product.options.label}:{' '}
                        <strong className="text-white">{selectedVariant}</strong>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {product.options.values.map((val) => {
                          const isSelected = selectedVariant === val;
                          return (
                            <label
                              key={val}
                              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                                isSelected
                                  ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
                                  : 'border-white/15 bg-[#0A0A0A] text-neutral-200 hover:border-[#FF6B00]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="variant"
                                value={val}
                                checked={isSelected}
                                onChange={() => setSelectedVariant(val)}
                                className="sr-only"
                              />
                              {val}
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}

                  {/* Quantity + Unit */}
                  <div className="flex items-center gap-4">
                    <div
                      role="group"
                      aria-label="Quantidade"
                      className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0A0A] p-1"
                    >
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Diminuir"
                        className="cursor-pointer rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, Math.min(99, Number(e.target.value) || 1)))
                        }
                        aria-label="Quantidade"
                        className="w-12 bg-transparent text-center font-display text-sm font-bold text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                        aria-label="Aumentar"
                        className="cursor-pointer rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xs font-medium text-neutral-400">
                      {product.unit}
                    </span>
                  </div>

                  {/* Primary & Secondary CTAs */}
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleAdd}
                      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-sm font-extrabold transition ${
                        justAdded
                          ? 'bg-white text-black'
                          : 'bg-[#FF6B00] text-black hover:bg-[#FF7E21]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-4 w-4 stroke-[2.5]" />
                          <span>Adicionado ao carrinho</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          <span>Adicionar ao carrinho</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappAskUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-display text-xs font-bold text-neutral-100 transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
                    >
                      <span>Tirar dúvida com um vendedor</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Trust Benefits Checklist */}
                  <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-neutral-300">
                    {STORE_INFO.ctaBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CurtainReveal>
            </div>
          </div>
        </section>

        {/* Details Section: Descrição + Especificações Técnicas */}
        <section
          aria-label="Detalhes do produto"
          className="mx-auto mt-16 max-w-7xl border-t border-white/10 px-5 pt-14 lg:px-10"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <CurtainReveal>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Descrição
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {product.description}
                </p>
              </CurtainReveal>
            </div>

            <div className="lg:col-span-7">
              <CurtainReveal delay={0.1}>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Especificações técnicas
                </h2>
                <dl className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141414]">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400 sm:col-span-4">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-white sm:col-span-8">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CurtainReveal>
            </div>
          </div>
        </section>

        {/* Related Products ("Quem leva este, leva também") */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-title"
            className="mx-auto mt-16 max-w-7xl border-t border-white/10 px-5 pt-14 lg:px-10"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <CurtainReveal>
                <h2
                  id="related-title"
                  className="font-display text-2xl font-extrabold text-white sm:text-3xl"
                >
                  Quem leva este, leva também
                </h2>
              </CurtainReveal>
              <Link
                to="/catalogo"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#FF6B00] transition hover:text-[#FF7E21]"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((rel, idx) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onAddToCart={(p) => onAddToCart(p, 1, p.options?.values?.[0] ?? null)}
                  delay={idx * 0.06}
                />
              ))}
            </div>
          </section>
        )}

        <FinalCtaSection
          title="Garanta o seu com atendimento direto"
          subtitle="Chame no WhatsApp para confirmar cores em estoque e reservar sua retirada no balcão em Patrocínio."
        />
      </main>

      <Footer />
    </div>
  );
}
