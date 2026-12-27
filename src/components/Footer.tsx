import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/products';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de saber sobre disponibilidade de produtos para retirada na loja em Patrocínio.'
  );

  return (
    <footer id="contato" className="mt-20 border-t border-white/10 bg-[#070707]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-white">
              Multi<span className="text-[#FF6B00]">mídia</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
              Acessórios eletrônicos, utilidades e presentes em Patrocínio, MG.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-2.5 text-sm text-neutral-300">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Navegação
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="transition hover:text-[#FF6B00]">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/catalogo" className="transition hover:text-[#FF6B00]">
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=ofertas" className="transition hover:text-[#FF6B00]">
                  Ofertas
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="transition hover:text-[#FF6B00]">
                  Bio & História
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-neutral-300">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Onde estamos
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
              <span>
                {STORE_INFO.address}
                <br />
                <span className="text-neutral-500">{STORE_INFO.cep}</span>
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#FF6B00]" />
              <span>{STORE_INFO.hours}</span>
            </p>
          </div>

          <div className="space-y-3 text-sm text-neutral-300">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Fale com a gente
            </h3>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition hover:text-[#FF6B00]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#FF6B00]" />
              <span>WhatsApp: {STORE_INFO.whatsappDisplay}</span>
            </a>
            <a
              href="tel:+553438314250"
              className="flex items-center gap-2.5 transition hover:text-[#FF6B00]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#FF6B00]" />
              <span>Fixo: {STORE_INFO.phone}</span>
            </a>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition hover:text-[#FF6B00]"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#FF6B00]" />
              <span>{STORE_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.fullName}. Todos os direitos reservados.
          </p>
          <p>Patrocínio — Minas Gerais</p>
        </div>
      </div>
    </footer>
  );
}
