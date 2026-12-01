import React from "react";
import { ArrowDownRight, MessageCircle, MapPin, Truck, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/products";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-carbon-border bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/25 via-carbon to-carbon">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Nueva Colección · Ciudad del Este
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            PRENDAS EN TENDENCIA.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-dark">
              ESTILO SIN LÍMITES.
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Moda urbana masculina, cortes baggy, básicos pesados y perfumería árabe importada al mejor precio de Ciudad del Este. Arma tu pedido online y recíbelo hoy mismo.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-carbon font-extrabold px-7 py-4 rounded-xl text-sm tracking-wide uppercase transition-all shadow-xl shadow-gold/15"
            >
              Explorar Catálogo
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hola Prestige CDE! Quiero consultar disponibilidad de prendas."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-carbon-border hover:border-gold/60 bg-carbon-card text-white font-semibold px-7 py-4 rounded-xl text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Consultar por WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-carbon-border/80 max-w-lg">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-gold">+27.2K</p>
              <p className="text-xs text-zinc-400">Comunidad en IG</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-1">
                <MapPin className="w-4 h-4 text-gold" /> 3 Locales
              </p>
              <p className="text-xs text-zinc-400">Santa Ana · C. Nueva · Km 7</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-1">
                <Truck className="w-4 h-4 text-gold" /> Todo PY
              </p>
              <p className="text-xs text-zinc-400">Delivery & Encomiendas</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm rounded-3xl border border-gold/30 bg-carbon-card p-8 text-center shadow-2xl">
            <div className="absolute -top-3 right-6 bg-gold text-carbon text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
              @prestigecdeof
            </div>
            <img
              src="/logo.png"
              alt="Logo Oficial Prestige CDE"
              className="w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full object-cover border-2 border-gold/60 shadow-2xl"
            />
            <h2 className="mt-6 font-serif text-2xl font-bold tracking-[0.2em] text-gold">
              PRESTIGE
            </h2>
            <p className="text-xs tracking-[0.25em] text-zinc-400 uppercase mt-1">
              Tienda Urbana CDE - PY
            </p>
            <div className="mt-6 pt-5 border-t border-carbon-border text-xs text-zinc-400 space-y-1">
              <p className="text-zinc-200 font-semibold">Horario de Atención</p>
              <p>Lunes a Sábado · 10:00hs a 18:00hs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
