import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl, formatBRL } from '../data/products';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string | null | undefined, delta: number) => void;
  onRemoveItem: (productId: string, variant: string | null | undefined) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsConfirming(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isConfirming) setIsConfirming(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isConfirming, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const buildOrderUrl = () => {
    const lines = [
      `Olá, ${STORE_INFO.fullName}! Gostaria de reservar meu pedido pelo WhatsApp:`,
      '',
      ...items.map((item) => {
        const variantSuffix = item.variant ? ` (${item.variant})` : '';
        return `• ${item.quantity}x ${item.product.name}${variantSuffix} — ${formatBRL(
          item.product.price * item.quantity
        )}`;
      }),
      '',
      `*Total:* ${formatBRL(subtotal)}`,
      `*Retirada:* Exclusiva na loja (${STORE_INFO.address})`,
    ];

    if (customerName.trim()) {
      lines.push(`*Nome:* ${customerName.trim()}`);
    }

    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho"
    >
      <div
        onClick={() => {
          setIsConfirming(false);
          onClose();
        }}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111111] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            {isConfirming ? (
              <MessageCircle className="h-5 w-5 text-[#FF6B00]" />
            ) : (
              <ShoppingBag className="h-5 w-5 text-[#FF6B00]" />
            )}
            <h2 className="font-display text-lg font-extrabold">
              {isConfirming ? 'Confirmar pedido' : `Carrinho (${totalCount})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsConfirming(false);
              onClose();
            }}
            aria-label="Fechar carrinho"
            className="cursor-pointer rounded-full p-2 text-neutral-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-[#FF6B00]">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <p className="mt-4 font-display text-lg font-bold">Seu carrinho está vazio</p>
            <p className="mt-1.5 text-sm text-neutral-400">
              Escolha acessórios, fones ou presentes na vitrine para montar seu pedido.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 cursor-pointer rounded-full bg-[#FF6B00] px-6 py-3 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
            >
              Ver produtos
            </button>
          </div>
        ) : isConfirming ? (
          /* WhatsApp Order Verification Step */
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              <div className="rounded-2xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
                  <div>
                    <p className="font-display text-sm font-extrabold text-white">
                      Confira seu pedido antes de enviar
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                      Ao confirmar, você será redirecionado para o WhatsApp da{' '}
                      <strong className="text-white">{STORE_INFO.fullName}</strong> para
                      confirmar disponibilidade e reservar sua retirada na loja.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#1A1A1A] p-4">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Resumo dos itens ({totalCount})
                </p>
                <ul className="divide-y divide-white/10">
                  {items.map(({ product, variant, quantity }) => (
                    <li
                      key={`${product.id}-${variant ?? 'default'}`}
                      className="flex items-start justify-between gap-3 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-white">
                          {quantity}x {product.name}
                        </p>
                        {variant && (
                          <p className="text-xs text-neutral-400">{variant}</p>
                        )}
                      </div>
                      <span className="shrink-0 font-display font-bold text-[#FF6B00]">
                        {formatBRL(product.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Total estimado
                  </span>
                  <span className="font-display text-xl font-extrabold text-white">
                    {formatBRL(subtotal)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#161616] p-4 text-xs text-neutral-300">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>
                    <strong className="text-white">Retirada exclusiva na loja:</strong>{' '}
                    {STORE_INFO.address}
                  </span>
                </p>
                {customerName.trim() && (
                  <p>
                    <strong className="text-white">Nome informado:</strong>{' '}
                    {customerName.trim()}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2.5 border-t border-white/10 bg-[#0A0A0A] px-6 py-5">
              <a
                href={buildOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsConfirming(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3.5 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Confirmar e abrir WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </a>

              <button
                type="button"
                onClick={() => setIsConfirming(false)}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 px-6 py-3 font-display text-xs font-bold text-neutral-200 transition hover:border-white/30 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Voltar e revisar carrinho</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map(({ product, variant, quantity }) => (
                <div
                  key={`${product.id}-${variant ?? 'default'}`}
                  className="flex gap-3.5 rounded-2xl border border-white/10 bg-[#1A1A1A] p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl bg-[#E5E5E5] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold leading-snug text-white">
                          {product.name}
                        </h3>
                        {variant && (
                          <p className="mt-0.5 text-xs text-neutral-400">{variant}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id, variant)}
                        aria-label={`Remover ${product.name}`}
                        className="cursor-pointer rounded p-1 text-neutral-500 transition hover:bg-white/10 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-display text-base font-extrabold text-[#FF6B00]">
                        {formatBRL(product.price * quantity)}
                      </span>

                      <div className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0A0A]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, variant, -1)}
                          aria-label="Diminuir quantidade"
                          className="cursor-pointer px-2.5 py-1 text-neutral-300 transition hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, variant, 1)}
                          aria-label="Aumentar quantidade"
                          className="cursor-pointer px-2.5 py-1 text-neutral-300 transition hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Store pickup & WhatsApp-only order notice */}
              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#161616] p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-white">
                      Retirada exclusiva na loja
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                      Não fazemos entrega em casa. Seu pedido é direcionado ao WhatsApp para
                      reserva e retirada em {STORE_INFO.address}.
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Seu nome (opcional)"
                  className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-500 focus:border-[#FF6B00] focus:outline-none"
                />
              </div>
            </div>

            <div className="border-t border-white/10 bg-[#0A0A0A] px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-neutral-400">Subtotal</span>
                <span className="font-display text-2xl font-extrabold text-white">
                  {formatBRL(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsConfirming(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3.5 font-display text-sm font-extrabold text-black transition hover:bg-[#FF7E21]"
              >
                <span>Mandar pedido pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onClearCart}
                className="mt-3 w-full cursor-pointer text-center text-xs font-medium text-neutral-500 transition hover:text-neutral-300"
              >
                Limpar carrinho
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
