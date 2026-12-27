import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO } from '../data/products';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  showCartButton?: boolean;
}

export function Navbar({ cartCount, onOpenCart, showCartButton = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="border-b border-white/10 bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <Link
          to="/"
          className="font-display text-lg font-extrabold tracking-tight text-white md:text-xl"
        >
          {STORE_INFO.name}
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-8 text-sm font-medium text-neutral-200 md:flex">
          <Link to="/catalogo" className="transition hover:text-[#FF6B00]">
            Catálogo
          </Link>
          {isHome ? (
            <a href="#destaques" className="transition hover:text-[#FF6B00]">
              Destaques
            </a>
          ) : (
            <Link to="/#destaques" className="transition hover:text-[#FF6B00]">
              Destaques
            </Link>
          )}
          <Link to="/sobre" className="transition hover:text-[#FF6B00]">
            Bio
          </Link>
          {isHome ? (
            <a href="#contato" className="transition hover:text-[#FF6B00]">
              Contato
            </a>
          ) : (
            <Link to="/#contato" className="transition hover:text-[#FF6B00]">
              Contato
            </Link>
          )}

          {showCartButton && (
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B00] px-4 py-2 font-display text-xs font-extrabold text-black transition hover:bg-[#FF7E21]"
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[2.25]" />
              <span>Carrinho ({cartCount})</span>
            </button>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          {showCartButton && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir carrinho com ${cartCount} itens`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-3.5 py-1.5 font-display text-xs font-extrabold text-black"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>({cartCount})</span>
            </button>
          )}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#111111] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2.5 text-base font-medium text-neutral-100">
            <Link
              to="/"
              onClick={closeMenu}
              className="rounded-lg px-2 py-2 transition hover:bg-white/5 hover:text-[#FF6B00]"
            >
              Início
            </Link>
            <Link
              to="/catalogo"
              onClick={closeMenu}
              className="rounded-lg px-2 py-2 transition hover:bg-white/5 hover:text-[#FF6B00]"
            >
              Catálogo completo
            </Link>
            <Link
              to="/sobre"
              onClick={closeMenu}
              className="rounded-lg px-2 py-2 transition hover:bg-white/5 hover:text-[#FF6B00]"
            >
              Bio & História
            </Link>
            <a
              href={isHome ? '#contato' : '/#contato'}
              onClick={closeMenu}
              className="rounded-lg px-2 py-2 transition hover:bg-white/5 hover:text-[#FF6B00]"
            >
              Contato
            </a>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenCart();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-4 py-3 font-display text-sm font-bold text-black"
            >
              <ShoppingBag className="h-4 w-4" />
              Carrinho ({cartCount})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
