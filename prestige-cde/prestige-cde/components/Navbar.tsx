"use client";

import React from "react";
import { ShoppingBag, Instagram } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-carbon-border bg-carbon/90 backdrop-blur-md">
      <div className="bg-gold text-carbon text-[11px] sm:text-xs font-bold tracking-wider text-center py-1.5 px-3 uppercase">
        Envíos a todo Paraguay · Retiro en sucursales CDE (10:00 a 18:00 hs)
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Prestige Tienda Urbana CDE"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-gold/50 shadow-md"
          />
          <div>
            <span className="block font-serif text-lg sm:text-xl font-bold tracking-[0.18em] text-gold leading-none">
              PRESTIGE
            </span>
            <span className="block text-[10px] tracking-[0.22em] text-zinc-400 mt-1 uppercase">
              Tienda Urbana CDE-PY
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
          <a href="#catalogo" className="hover:text-gold transition-colors">
            Catálogo
          </a>
          <a href="#sucursales" className="hover:text-gold transition-colors">
            Sucursales CDE
          </a>
          <a href="#envios" className="hover:text-gold transition-colors">
            Envíos & Pagos
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/prestigecdeof/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Prestige CDE"
            className="p-2.5 rounded-full border border-carbon-border text-zinc-300 hover:text-gold hover:border-gold/50 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <button
            onClick={openCart}
            className="relative flex items-center gap-2 bg-gold hover:bg-gold-light text-carbon font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-all shadow-lg shadow-gold/10"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Pedido</span>
            <span className="bg-carbon text-gold text-xs font-extrabold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
