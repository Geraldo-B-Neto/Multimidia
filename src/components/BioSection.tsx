import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { STORE_INFO } from '../data/products';
import { CurtainReveal, ParallaxLayer } from './MotionPrimitives';

export function BioSection() {
  return (
    <section
      id="sobre"
      className="relative mt-20 w-full overflow-hidden bg-[#FF6B00] text-black lg:mt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
        {/* Minimal Left Title + Link to Dedicated Bio Page */}
        <div className="lg:col-span-5">
          <CurtainReveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              <MapPin className="h-3.5 w-3.5" />
              {STORE_INFO.city}
            </span>
          </CurtainReveal>

          <CurtainReveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-black sm:text-6xl">
              Multi
              <span className="block text-white">mídia</span>
            </h2>
          </CurtainReveal>

          <CurtainReveal delay={0.16}>
            <p className="mt-4 font-display text-base font-extrabold text-black/85 sm:text-lg">
              {STORE_INFO.address}
            </p>
          </CurtainReveal>

          <CurtainReveal delay={0.22}>
            <Link
              to="/sobre"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-black px-8 py-4 font-display text-sm font-extrabold text-white shadow-xl transition hover:bg-neutral-900 sm:text-base"
            >
              <span>Conheça nossa bio</span>
              <ArrowRight className="h-5 w-5 text-[#FF6B00]" />
            </Link>
          </CurtainReveal>
        </div>

        {/* Stacked Tilted Photography with Opposite Parallax */}
        <div className="relative lg:col-span-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[5.5rem] font-extrabold uppercase leading-none tracking-tighter text-black/10 sm:text-[8rem]"
          >
            PTC·MG
          </span>

          <div className="relative z-10 mx-auto grid max-w-xl grid-cols-12 items-center gap-4">
            <div className="col-span-7">
              <ParallaxLayer offset={24} scaleRange={[1.08, 1.04]}>
                <div className="relative -rotate-2">
                  <div className="absolute inset-0 translate-x-2 -translate-y-2 rotate-3 bg-black shadow-xl" />
                  <div className="relative aspect-[3/4] overflow-hidden border-2 border-black bg-[#1A1A1A] shadow-2xl">
                    <img
                      src="/images/hero-presente.jpg"
                      alt="Vitrine de presentes e eletrônicos Multimídia"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </ParallaxLayer>
            </div>

            <div className="col-span-5 -ml-6 mt-12 sm:-ml-10">
              <ParallaxLayer offset={-22} scaleRange={[1.08, 1.04]}>
                <div className="rotate-3 overflow-hidden border-2 border-white bg-[#1A1A1A] shadow-2xl">
                  <img
                    src="/images/bento-fones.jpg"
                    alt="Fones TWS Multimídia Eletrônicos"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
