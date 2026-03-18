"use client";

import { useCart } from "@/context/CartContext";
import { X, ShoppingBag, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, cartTotal, cartCount, removeFromCart, updateQty } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${isCartOpen ? "show" : ""}`}
        onClick={closeCart}
      />
      {/* Drawer */}
      <div className={`cart-drawer flex flex-col ${isCartOpen ? "open" : ""}`}>
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold">
            Your Cart{" "}
            <span className="text-sm font-normal text-zinc-400 font-sans">
              ({cartCount} item{cartCount !== 1 ? "s" : ""})
            </span>
          </h2>
          <button onClick={closeCart}>
            <X strokeWidth={1.5} className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-zinc-400">
              <ShoppingBag strokeWidth={1} className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3 items-start">
                <img
                  src={item.img}
                  className="w-16 h-20 object-cover rounded-xl flex-shrink-0"
                  alt={item.name}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-zinc-900 leading-tight">{item.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {item.color ? item.color + " · " : ""}
                    {item.size}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button className="qty-btn w-7 h-7 text-xs" onClick={() => updateQty(i, -1)}>
                        −
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                      <button className="qty-btn w-7 h-7 text-xs" onClick={() => updateQty(i, 1)}>
                        +
                      </button>
                    </div>
                    <span className="text-sm font-bold">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(i)}
                  className="text-zinc-300 hover:text-zinc-600 transition-colors mt-0.5"
                >
                  <X strokeWidth={2} className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-zinc-100">
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={closeCart}
            className="block w-full bg-zinc-900 text-white rounded-[1rem] py-4 text-sm font-semibold hover:bg-zinc-700 transition-colors text-center"
          >
            Proceed to Checkout
          </Link>
          <button
            onClick={closeCart}
            className="w-full mt-2 border border-zinc-200 rounded-[1rem] py-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
}

export function Toast() {
  const { toast } = useCart();
  return (
    <div className={`toast ${toast ? "show" : ""}`}>
      <CheckCircle strokeWidth={1.5} className="w-4 h-4 text-emerald-400" />
      <span>{toast}</span>
    </div>
  );
}
