import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, cartTotal, updateCartQuantity, removeFromCart, currentUser } = useApp();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const checkoutHref = currentUser ? '/checkout' : '/auth?redirect=%2Fcheckout';

  return (
    <div className="fixed inset-0 z-[60]">
      <button type="button" aria-label="Close cart" onClick={onClose} className="absolute inset-0 bg-stone-950/35 backdrop-blur-[2px]" />
      <aside role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-stone-200 bg-white shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <div><h2 id="cart-drawer-title" className="font-display text-lg font-bold text-stone-900">Your Cart</h2><p className="text-xs text-stone-500">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p></div>
          <button type="button" onClick={onClose} aria-label="Close cart" className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30"><X className="h-5 w-5" /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-800"><ShoppingBag className="h-7 w-7" /></span>
            <h3 className="mt-4 font-display text-base font-bold text-stone-900">Your cart is empty</h3>
            <p className="mt-1 text-sm text-stone-500">Explore fresh harvests from nearby gardens.</p>
            <Link to="/products" onClick={onClose} className="mt-5 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900">Browse Harvests</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {cart.map(({ product, quantity }) => (
                <article key={product.id} className="flex gap-3 border-b border-stone-100 pb-4">
                  <Link to={`/product/${product.id}`} onClick={onClose} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100"><img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover object-center" /></Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${product.id}`} onClick={onClose} className="line-clamp-2 text-sm font-semibold text-stone-900 hover:text-emerald-800">{product.name}</Link>
                    <p className="mt-0.5 text-xs text-stone-500">₹{product.price} / {product.unitAmount}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-stone-200">
                        <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => updateCartQuantity(product.id, quantity - 1)} className="p-1.5 text-stone-600 hover:text-emerald-800"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="min-w-7 text-center text-xs font-semibold text-stone-800">{quantity}</span>
                        <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => updateCartQuantity(product.id, quantity + 1)} className="p-1.5 text-stone-600 hover:text-emerald-800"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name} from cart`} className="rounded-md p-1.5 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="space-y-3 border-t border-stone-100 bg-stone-50/80 px-5 py-4">
              <div className="flex items-center justify-between text-sm"><span className="text-stone-600">Subtotal</span><span className="font-bold text-stone-900">₹{cartTotal.toFixed(2)}</span></div>
              <Link to={checkoutHref} onClick={onClose} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 active:scale-[0.99]">Continue to Checkout <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/cart" onClick={onClose} className="block text-center text-xs font-semibold text-emerald-800 hover:underline">View full cart</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
