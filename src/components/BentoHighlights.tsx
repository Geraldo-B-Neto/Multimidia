import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BENTO_HIGHLIGHTS } from '../data/products';
import { CurtainReveal, ParallaxLayer } from './MotionPrimitives';

export function BentoHighlights() {
  return (
    <section id="destaques" className="mx-auto max-w-7xl px-5 pt-16 lg:px-10 lg:pt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <CurtainReveal>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
              Explore por coleção
            </span>
          </CurtainReveal>
          <CurtainReveal delay={0.08}>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Destaques
            </h2>
          </CurtainReveal>
        </div>

        <CurtainReveal delay={0.14}>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 font-display text-xs font-bold text-white transition hover:border-[#FF6B00] hover:text-[#FF6B00] sm:text-sm"
          >
            <span>Abrir catálogo completo</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </CurtainReveal>
      </div>

      {/* Fluid Asymmetric 12-Column Bento Mosaic (6 Categories) */}
      <div className="grid auto-rows-[210px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6 lg:auto-rows-[205px] lg:grid-cols-12 lg:gap-5">
        {BENTO_HIGHLIGHTS.map((item, idx) => (
          <CurtainReveal
            key={item.slug}
            delay={idx * 0.07}
            distance={36}
            bleed={false}
            className={`h-full rounded-2xl ${item.gridClass}`}
          >
            <Link
              to={`/catalogo?categoria=${item.slug}`}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-[#1D1D1D] ring-1 ring-white/10 transition duration-300 hover:ring-[#FF6B00]/80"
            >
              <ParallaxLayer offset={16} scaleRange={[1.12, 1.08]} className="h-full w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </ParallaxLayer>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition group-hover:via-black/20" />

              {/* Top-right subtle interactive arrow badge */}
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition duration-300 group-hover:bg-[#FF6B00] group-hover:text-black">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Bottom-left title + eyebrow */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-[#FF6B00]">
                  {item.eyebrow}
                </span>
                <h3 className="mt-0.5 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {item.title}
                </h3>
              </div>
            </Link>
          </CurtainReveal>
        ))}
      </div>
    </section>
  );
}
