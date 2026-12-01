"use client";

import React, { useState } from "react";
import { Search, Plus, Check, ShoppingBag, X } from "lucide-react";
import { Category, PRODUCTS, Product, formatGs } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

const CATEGORIES: Category[] = [
  "Todo",
  "Jeans & Baggy",
  "Remeras & Polos",
  "Perfumes & Decants",
  "Conjuntos & Abrigos",
];

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Todo");
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addItem } = useCart();

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === "Todo" || p.category === selectedCategory;
    const matchText =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchText;
  });

  const openModal = (product: Product) => {
    setActiveProduct(product);
    setSelectedSize(product.sizes[0] || "");
  };

  const handleQuickAdd = (product: Product, size: string) => {
    addItem(product, size);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1200);
    setActiveProduct(null);
  };

  return (
    <section id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Catálogo Oficial
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Selección Destacada
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Elige tu prenda y talle para enviarnos tu pedido directo por WhatsApp.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar baggy, polo, decant..."
            className="w-full bg-carbon-card border border-carbon-border focus:border-gold rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                active
                  ? "bg-gold text-carbon font-bold shadow-md shadow-gold/10"
                  : "bg-carbon-card text-zinc-300 border border-carbon-border hover:border-gold/40"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl border border-carbon-border bg-carbon-card overflow-hidden flex flex-col justify-between hover:border-gold/50 transition-all"
          >
            <div>
              {/* Visual Showcase Card */}
              <div
                onClick={() => openModal(product)}
                className={`relative h-56 bg-gradient-to-br ${product.accentGradient} p-5 flex flex-col justify-between cursor-pointer border-b border-carbon-border`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 bg-black/50 px-2.5 py-1 rounded-md border border-white/10">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="text-[10px] font-black uppercase tracking-wider bg-gold text-carbon px-2.5 py-1 rounded-md">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="my-auto text-center">
                  <img
                    src="/logo.png"
                    alt="Prestige"
                    className="w-14 h-14 mx-auto rounded-full opacity-25 group-hover:opacity-45 group-hover:scale-105 transition-all"
                  />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold/80 mt-2 font-semibold">
                    Prestige Drop
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((sz) => (
                    <span
                      key={sz}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-black/60 text-zinc-300 border border-white/10"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <h3
                  onClick={() => openModal(product)}
                  className="font-bold text-base text-white group-hover:text-gold transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
              <div>
                <span className="block text-[10px] uppercase text-zinc-500">Precio</span>
                <span className="text-lg font-extrabold text-gold">
                  {formatGs(product.priceGs)}
                </span>
              </div>

              <button
                onClick={() => openModal(product)}
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-gold hover:text-carbon text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all"
              >
                {justAddedId === product.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Agregado
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" /> Elegir Talle
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Size Selector Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-gold/40 bg-carbon-card p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold">
                  {activeProduct.category}
                </span>
                <h3 className="text-xl font-extrabold text-white mt-0.5">
                  {activeProduct.name}
                </h3>
                <p className="text-lg font-bold text-gold mt-1">
                  {formatGs(activeProduct.priceGs)}
                </p>
              </div>
              <button
                onClick={() => setActiveProduct(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">
              {activeProduct.description}
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2.5">
                Selecciona Talle / Presentación:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      selectedSize === sz
                        ? "border-gold bg-gold text-carbon"
                        : "border-carbon-border bg-carbon text-zinc-300 hover:border-gold/50"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleQuickAdd(activeProduct, selectedSize)}
              className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-carbon font-extrabold py-3.5 rounded-xl text-sm uppercase tracking-wide transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              Agregar al Pedido
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
