import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/products';
import { CurtainReveal, ParallaxLayer } from './MotionPrimitives';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function HeroSection({ cartCount, onOpenCart }: HeroSectionProps) {
  const whatsappHeroUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Multimídia Eletrônicos e gostaria de mais informações.'
  );

  return (
    <header className="bg-[#0A0A0A]">
      <Navbar cartCount={cartCount} onOpenCart={onOpenCart} />

      {/* DESKTOP HERO (Matches heroDesktop.png with CurtainReveal + Parallax) */}
      <div className="hidden bg-[#FF6B00] md:block">
        <div className="mx-auto flex min-h-[550px] max-w-7xl items-stretch lg:min-h-[610px]">
          {/* Left Black Column with bottom orange frame strip */}
          <div className="mb-4 flex w-[45%] flex-col justify-between bg-[#0A0A0A] px-8 py-10 lg:px-12 lg:py-12">
            <div className="pt-2">
              <CurtainReveal immediate delay={0.05} duration={0.78}>
                <h1 className="font-display text-[4.5rem] font-extrabold leading-[0.88] tracking-tight text-white lg:text-[5.75rem]">
                  Multi
                  <span className="block text-[#FF6B00]">mídia</span>
                </h1>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.2} duration={0.72}>
                <p className="mt-7 max-w-sm font-display text-lg font-bold leading-snug text-white lg:text-[1.35rem]">
                  Acessórios eletrônicos, utilidades e presentes em Patrocínio, MG.
                </p>
              </CurtainReveal>
            </div>

            <CurtainReveal immediate delay={0.32} duration={0.65}>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-neutral-300 lg:text-sm">
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#FF6B00]"
                >
                  {STORE_INFO.whatsappDisplay}
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#FF6B00]"
                >
                  {STORE_INFO.instagramHandle}
                </a>
              </div>
            </CurtainReveal>
          </div>

          {/* Right Orange Column with Two Tilted Stacked Photo Cards + Parallax */}
          <div className="relative flex w-[55%] items-stretch justify-between gap-5 overflow-hidden px-6 py-7 lg:gap-7 lg:px-10 lg:py-8">
            {/* Left Tilted Card + CTA below */}
            <div className="flex w-[44%] flex-col justify-between pb-2">
              <ParallaxLayer offset={18} scaleRange={[1, 1]} className="mt-1">
                <CurtainReveal immediate delay={0.14} duration={0.82} bleed={false} className="p-3 -m-3">
                  <Link
                    to="/catalogo?categoria=acessorios"
                    className="group relative block aspect-[3/4] w-full select-none"
                  >
                    <div className="absolute inset-0 translate-x-1 -translate-y-1 rotate-2 bg-white shadow-md transition-transform duration-300 group-hover:rotate-3" />
                    <div className="absolute inset-0 -translate-x-1 translate-y-1 -rotate-2 bg-white/95 shadow-md transition-transform duration-300 group-hover:-rotate-3" />
                    <div className="relative h-full w-full overflow-hidden border border-white/20 bg-[#222222] shadow-xl">
                      <img
                        src="/images/hero-acessorio.jpg"
                        alt="Acessórios eletrônicos Multimídia"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3.5 pb-3 pt-8">
                        <span className="text-xs font-medium text-white/90">
                          Acessórios eletrônicos
                        </span>
                      </div>
                    </div>
                  </Link>
                </CurtainReveal>
              </ParallaxLayer>

              <CurtainReveal immediate delay={0.34}>
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-black transition hover:opacity-80 lg:text-2xl"
                >
                  <span>chame no WhatsApp</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </CurtainReveal>
            </div>

            {/* Right Tall Tilted Card with opposite-speed parallax */}
            <div className="flex w-[53%] items-stretch">
              <ParallaxLayer offset={28} scaleRange={[1, 1]} className="w-full translate-y-3">
                <CurtainReveal immediate delay={0.24} duration={0.85} bleed={false} className="h-full p-3 -m-3">
                  <Link
                    to="/catalogo?categoria=presentes"
                    className="group relative block h-full min-h-[430px] w-full select-none"
                  >
                    <div className="absolute inset-0 translate-x-2 -translate-y-1 rotate-2 bg-[#A83E00] shadow-md transition-transform duration-300 group-hover:rotate-3" />
                    <div className="absolute inset-0 -translate-x-1 rotate-1 bg-[#1A1A1A] shadow-md" />
                    <div className="relative h-full w-full rotate-[1.5deg] overflow-hidden border border-white/15 bg-[#222222] shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                      <img
                        src="/images/hero-presente.jpg"
                        alt="Presentes e utilidades Multimídia"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-4 pb-5 pt-10">
                        <span className="text-xs font-medium text-white/90">
                          Presentes e utilidades
                        </span>
                      </div>
                    </div>
                  </Link>
                </CurtainReveal>
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE HERO (Matches HeroMobile.png with CurtainReveal) */}
      <div className="bg-[#0A0A0A] px-5 pb-9 pt-5 md:hidden">
        <CurtainReveal immediate delay={0.05}>
          <h1 className="font-display text-[2.65rem] font-extrabold leading-[0.98] tracking-tight text-white">
            Tudo em um
            <span className="block text-[#FF6B00]">só lugar</span>
          </h1>
        </CurtainReveal>

        <CurtainReveal immediate delay={0.16}>
          <p className="mt-3 max-w-xs font-display text-base font-semibold leading-snug text-neutral-300">
            Acessórios, utilidades e presentes em Patrocínio
          </p>
        </CurtainReveal>

        <CurtainReveal immediate delay={0.24}>
          <div className="relative mx-auto mt-7 flex max-w-sm items-center justify-center py-2">
            <Link to="/catalogo?categoria=acessorios" className="relative z-10 w-[52%] -rotate-3">
              <div className="absolute inset-0 translate-x-1 -translate-y-1 rotate-2 bg-white" />
              <div className="absolute inset-0 -translate-x-1 translate-y-1 -rotate-2 bg-white/90" />
              <div className="relative aspect-[3/4] overflow-hidden bg-[#222222] shadow-xl">
                <img
                  src="/images/hero-acessorio.jpg"
                  alt="Acessórios eletrônicos"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-3 pb-2.5 pt-8">
                  <span className="text-xs font-medium text-white">Acessórios</span>
                </div>
              </div>
            </Link>

            <Link to="/catalogo?categoria=presentes" className="relative z-20 -ml-6 mt-5 w-[54%] rotate-2">
              <div className="absolute inset-0 translate-x-1.5 -translate-y-1.5 rotate-3 bg-[#FF6B00]" />
              <div className="absolute inset-0 translate-x-0.5 translate-y-1 -rotate-1 bg-[#D95900]" />
              <div className="relative aspect-[3/4] overflow-hidden bg-[#222222] shadow-2xl">
                <img
                  src="/images/hero-presente.jpg"
                  alt="Presentes e utilidades"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-3 pb-2.5 pt-8">
                  <span className="text-xs font-medium text-white">Presentes</span>
                </div>
              </div>
            </Link>
          </div>
        </CurtainReveal>

        <CurtainReveal immediate delay={0.32}>
          <a
            href={whatsappHeroUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-4 font-display text-base font-extrabold text-black shadow-lg transition active:scale-[0.99]"
          >
            <span>Chamar no WhatsApp</span>
            <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
          </a>
        </CurtainReveal>
      </div>
    </header>
  );
}
