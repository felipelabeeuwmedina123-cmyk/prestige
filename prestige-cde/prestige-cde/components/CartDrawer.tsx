"use client";

import React, { useState } from "react";
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { WHATSAPP_NUMBER, formatGs } from "@/lib/products";

const DELIVERY_OPTIONS = [
  "Retiro en Sucursal B° Santa Ana (CDE)",
  "Retiro en Sucursal B° Ciudad Nueva (CDE)",
  "Retiro en Sucursal Km 7 (@prestigekm7)",
  "Delivery en Ciudad del Este / Franco",
  "Envío por Encomienda al Interior del País",
];

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, totalGs } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState(DELIVERY_OPTIONS[0]);

  if (!isOpen) return null;

  const handleCheckoutWhatsApp = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}* (Talle/Medida: ${item.size}) x${
          item.quantity
        } — ${formatGs(item.product.priceGs * item.quantity)}`
    );

    const message = [
      `Hola *PRESTIGE CDE*! Quiero realizar el siguiente pedido desde la web:`,
      ``,
      ...lines,
      ``,
      `*Total estimado:* ${formatGs(totalGs)}`,
      `*Entrega:* ${deliveryMethod}`,
      customerName.trim() ? `*Cliente:* ${customerName.trim()}` : null,
      ``,
      `¿Me confirman disponibilidad para coordinar el pago?`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md bg-carbon-card border-l border-carbon-border h-full flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-carbon-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h3 className="font-extrabold text-lg text-white">Tu Pedido</h3>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-zinc-400 text-sm">Todavía no agregaste prendas a tu pedido.</p>
              <button
                onClick={closeCart}
                className="text-xs font-bold uppercase tracking-wider text-gold hover:underline"
              >
                Volver al catálogo
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.key}
                  className="p-3.5 rounded-xl border border-carbon-border bg-carbon flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-white truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Talle/Opción: <span className="text-gold font-semibold">{item.size}</span>
                    </p>
                    <p className="text-xs font-bold text-zinc-200 mt-1">
                      {formatGs(item.product.priceGs * item.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQty(item.key, -1)}
                      className="p-1.5 rounded-lg border border-carbon-border text-zinc-300 hover:border-gold"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.key, 1)}
                      className="p-1.5 rounded-lg border border-carbon-border text-zinc-300 hover:border-gold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeItem(item.key)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 ml-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-carbon-border space-y-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">
                    Tu Nombre (opcional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej: Lucas Benítez"
                    className="w-full bg-carbon border border-carbon-border focus:border-gold rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">
                    Sucursal de Retiro o Envío
                  </label>
                  <select
                    value={deliveryMethod}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    className="w-full bg-carbon border border-carbon-border focus:border-gold rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  >
                    {DELIVERY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-carbon-border bg-carbon space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Total del Pedido</span>
              <span className="text-xl font-extrabold text-gold">{formatGs(totalGs)}</span>
            </div>

            <button
              onClick={handleCheckoutWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-carbon font-extrabold py-3.5 rounded-xl text-sm uppercase tracking-wide transition-all shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Enviar Pedido por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
