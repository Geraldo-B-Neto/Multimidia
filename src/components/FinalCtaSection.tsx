import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/products';
import { CurtainReveal, ParallaxLayer } from './MotionPrimitives';

interface FinalCtaSectionProps {
  title?: string;
  subtitle?: string;
}

const MARQUEE_ITEMS = [
  'ACESSÓRIOS',
  'FONES TWS',
  'SMARTWATCHES',
  'CARREGADORES',
  'PRESENTES',
  'PATROCÍNIO - MG',
];

export function FinalCtaSection({
  title,
  subtitle = 'Reserve pelo WhatsApp e retire no Centro de Patrocínio.',
}: FinalCtaSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Multimídia Eletrônicos e quero fechar meu pedido.'
  );

  return (
    <section className="relative mt-20 w-full overflow-hidden bg-[#FF6B00] text-black lg:mt-24">
      {/* Full-bleed Kinetic Black Marquee Strip */}
      <div className="overflow-hidden border-y border-black bg-[#0A0A0A] py-3 text-[#FF6B00]">
        <div className="animate-marquee gap-10 font-display text-xs font-extrabold uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, i) => (
            <span key={`${label}-${i}`} className="flex shrink-0 items-center gap-10">
              <span>{label}</span>
              <span aria-hidden="true" className="text-white/40">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <ParallaxLayer
        offset={24}
        scaleRange={[1, 1]}
        className="pointer-events-none absolute -right-24 bottom-0 hidden h-[26rem] w-[26rem] opacity-10 lg:block"
      >
        <div className="h-full w-full rounded-full border-[44px] border-black" />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:py-18 lg:px-10 lg:py-20">
        <CurtainReveal>
          {title ? (
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-black sm:text-6xl">
              {title}
            </h2>
          ) : (
            <h2 className="font-display text-[2.75rem] font-extrabold uppercase leading-[0.9] tracking-[-0.035em] text-black sm:text-6xl lg:text-[5rem]">
              Leve o seu{' '}
              <span className="inline-block -rotate-1 bg-black px-3 py-1 text-[#FF6B00] sm:px-5">
                hoje mesmo
              </span>
            </h2>
          )}
        </CurtainReveal>

        <div className="mt-8 flex flex-col gap-6 border-t-2 border-black/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <CurtainReveal delay={0.1}>
            <p className="font-display text-lg font-extrabold text-black/90 sm:text-xl">
              {subtitle}
            </p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-black/70">
              {STORE_INFO.whatsappDisplay}
            </p>
          </CurtainReveal>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CurtainReveal delay={0.16}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0A0A0A] px-8 py-4 font-display text-base font-extrabold text-white shadow-xl transition hover:bg-neutral-900 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 text-[#FF6B00]" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-5 w-5 text-[#FF6B00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </CurtainReveal>

            <CurtainReveal delay={0.22}>
              <Link
                to="/catalogo"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-transparent px-7 py-4 font-display text-base font-extrabold text-black transition hover:bg-black hover:text-white sm:w-auto"
              >
                <span>Catálogo</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </CurtainReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
