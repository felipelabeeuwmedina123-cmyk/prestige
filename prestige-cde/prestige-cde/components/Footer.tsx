import React from "react";
import { Instagram, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="border-t border-carbon-border bg-carbon-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <img
            src="/logo.png"
            alt="Prestige CDE"
            className="w-12 h-12 rounded-full object-cover border border-gold/50"
          />
          <div>
            <p className="font-serif text-lg font-bold tracking-[0.2em] text-gold">
              PRESTIGE
            </p>
            <p className="text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Tienda Urbana CDE-PY · @prestigecdeof
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-zinc-300">
          <a
            href="https://www.instagram.com/prestigecdeof/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <Instagram className="w-4 h-4 text-gold" /> @prestigecdeof
          </a>
          <span className="text-zinc-600">•</span>
          <a
            href="https://www.instagram.com/prestigekm7/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <Instagram className="w-4 h-4 text-gold" /> @prestigekm7
          </a>
          <span className="text-zinc-600">•</span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" /> +595 974 136 061
          </a>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hola Prestige CDE! Vengo desde su catálogo web."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Prestige CDE"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-carbon font-extrabold text-xs px-4 py-3.5 rounded-full shadow-2xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </footer>
  );
}
