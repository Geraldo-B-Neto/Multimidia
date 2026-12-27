import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Footer } from '../components/Footer';
import { CurtainReveal, ParallaxLayer } from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { STORE_INFO, buildWhatsAppUrl } from '../data/products';

interface BioPageProps {
  cartCount: number;
  onOpenCart: () => void;
}

const MANIFESTO_STEPS = [
  {
    num: '01',
    title: 'Sem produto descartável',
    desc: 'Antes de colocar qualquer cabo, carregador ou fone na vitrine, testamos acabamento, potência real de carga e estabilidade de conexão.',
  },
  {
    num: '02',
    title: 'Teste presencial na hora',
    desc: 'Na loja da Av. Faria Pereira, você abre a caixa junto com a equipe, conecta no celular e confere tudo funcionando antes de sair.',
  },
  {
    num: '03',
    title: 'Agilidade em Patrocínio',
    desc: 'Precisa de um presente de última hora ou de um cabo urgente? Reserve pelo WhatsApp e retire rápido no balcão.',
  },
  {
    num: '04',
    title: 'Pós-venda de verdade',
    desc: 'Qualquer dúvida após a compra tem atendimento humano direto pelo WhatsApp ou presencialmente no centro de Patrocínio.',
  },
];

export function BioPage({ cartCount, onOpenCart }: BioPageProps) {
  useEffect(() => {
    document.title = `Nossa Bio | ${STORE_INFO.fullName}`;
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vi a bio da Multimídia Eletrônicos no site e gostaria de falar com a equipe.'
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar cartCount={cartCount} onOpenCart={onOpenCart} showCartButton />

      <main>
        {/* Top Editorial Manifesto Header */}
        <section className="mx-auto max-w-7xl px-5 pt-8 lg:px-10 lg:pt-12">
          <nav
            aria-label="Você está em"
            className="mb-8 flex items-center gap-2 text-xs text-neutral-400"
          >
            <Link to="/" className="transition hover:text-[#FF6B00]">
              Início
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">Bio & História</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <CurtainReveal immediate>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-4 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-black">
                  <MapPin className="h-3.5 w-3.5" />
                  {STORE_INFO.city}
                </span>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.08}>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl">
                  Multi<span className="text-[#FF6B00]">mídia</span>:
                  <span className="mt-1 block text-white">
                    tecnologia próxima e sem complicação.
                  </span>
                </h1>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.16}>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  Somos uma loja de Patrocínio, MG, dedicada a resolver o seu dia a dia com{' '}
                  <strong className="text-white">
                    acessórios eletrônicos duráveis, áudio de qualidade, utilidades inteligentes e
                    presentes criativos
                  </strong>
                  . Nada de catálogo genérico: cada item da nossa prateleira é escolhido a dedo
                  para funcionar bem desde o primeiro uso.
                </p>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.22}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/catalogo"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
                  >
                    <span>Explorar catálogo</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-display text-sm font-bold text-white transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
                  >
                    <span>Falar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </CurtainReveal>
            </div>

            {/* Right Asymmetric Orange Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#FF6B00] p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="-rotate-2 overflow-hidden rounded-2xl border-2 border-black bg-[#1A1A1A] shadow-xl">
                    <ParallaxLayer offset={18} scaleRange={[1.12, 1.06]}>
                      <img
                        src="/images/hero-acessorio.jpg"
                        alt="Acessórios Multimídia Eletrônicos"
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </ParallaxLayer>
                  </div>
                  <div className="mt-8 rotate-2 overflow-hidden rounded-2xl border-2 border-white bg-[#1A1A1A] shadow-xl">
                    <ParallaxLayer offset={-18} scaleRange={[1.12, 1.06]}>
                      <img
                        src="/images/hero-presente.jpg"
                        alt="Presentes e utilidades Multimídia"
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </ParallaxLayer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orange Contrast Manifesto Strip */}
        <section className="mx-auto mt-20 max-w-7xl px-5 lg:px-10">
          <div className="grid gap-6 rounded-3xl border border-white/10 bg-[#141414] p-7 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <CurtainReveal>
                <span className="font-display text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                  Nosso jeito de atender
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white">
                  Do balcão do Centro direto para a sua mão.
                </h2>
              </CurtainReveal>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              <CurtainReveal delay={0.08}>
                <div className="border-l-2 border-[#FF6B00] pl-4">
                  <span className="font-display text-2xl font-extrabold text-white">
                    Av. Faria Pereira
                  </span>
                  <p className="mt-1 text-xs text-neutral-400">
                    Nº 2211, no coração comercial de Patrocínio - MG
                  </p>
                </div>
              </CurtainReveal>
              <CurtainReveal delay={0.14}>
                <div className="border-l-2 border-[#FF6B00] pl-4">
                  <span className="font-display text-2xl font-extrabold text-white">
                    100% Testado
                  </span>
                  <p className="mt-1 text-xs text-neutral-400">
                    Conferência presencial e garantia direta conosco
                  </p>
                </div>
              </CurtainReveal>
              <CurtainReveal delay={0.2}>
                <div className="border-l-2 border-[#FF6B00] pl-4">
                  <span className="font-display text-2xl font-extrabold text-white">
                    Na hora
                  </span>
                  <p className="mt-1 text-xs text-neutral-400">
                    Reserve pelo WhatsApp e retire no balcão
                  </p>
                </div>
              </CurtainReveal>
            </div>
          </div>
        </section>

        {/* 4 Editorial Manifesto Pillars */}
        <section className="mx-auto mt-16 max-w-7xl px-5 lg:px-10">
          <div className="grid gap-5 md:grid-cols-2">
            {MANIFESTO_STEPS.map((step, idx) => (
              <CurtainReveal key={step.num} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111111] p-7 transition hover:border-[#FF6B00]/50">
                  <div>
                    <span className="font-display text-2xl font-extrabold text-[#FF6B00]">
                      {step.num}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-extrabold text-white sm:text-2xl">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {step.desc}
                    </p>
                  </div>
                </article>
              </CurtainReveal>
            ))}
          </div>
        </section>

        {/* Location & Store Channels */}
        <section className="mx-auto mt-16 max-w-7xl px-5 lg:px-10">
          <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#141414] lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-6">
              <CurtainReveal>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  Visite a loja física
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                  Passe para tomar um café e testar os lançamentos
                </h2>
              </CurtainReveal>

              <div className="mt-6 space-y-4 text-sm text-neutral-300">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>
                    <strong className="text-white">{STORE_INFO.address}</strong>
                    <br />
                    <span className="text-neutral-500">{STORE_INFO.cep}</span>
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>{STORE_INFO.hours}</span>
                </p>
                <a
                  href="tel:+553438314250"
                  className="flex items-center gap-3 transition hover:text-[#FF6B00]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>Telefone fixo: {STORE_INFO.phone}</span>
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-[#FF6B00]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>Instagram: {STORE_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="bg-[#222222] lg:col-span-6">
              <ParallaxLayer offset={16} scaleRange={[1.1, 1.05]} className="h-full w-full">
                <img
                  src="/images/banner-showcase.jpg"
                  alt="Produtos em destaque na Multimídia Eletrônicos"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </ParallaxLayer>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
