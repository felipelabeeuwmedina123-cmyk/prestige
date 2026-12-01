import React from "react";
import { MapPin, Clock, Truck, CreditCard, RefreshCw, ExternalLink } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/products";

const BRANCHES = [
  {
    name: "Casa Matriz · B° Santa Ana",
    city: "Ciudad del Este, Alto Paraná",
    hours: "Lunes a Sábado: 10:00hs a 18:00hs",
    tag: "Sede Principal",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Barrio+Santa+Ana+Ciudad+del+Este",
  },
  {
    name: "Sucursal · B° Ciudad Nueva",
    city: "Ciudad del Este, Alto Paraná",
    hours: "Lunes a Sábado: 10:00hs a 18:00hs",
    tag: "Tienda Física",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Barrio+Ciudad+Nueva+Ciudad+del+Este",
  },
  {
    name: "Sucursal Km 7 (@prestigekm7)",
    city: "Km 7, Ciudad del Este",
    hours: "Lunes a Sábado: 10:00hs a 18:00hs",
    tag: "Segunda Sucursal",
    mapsUrl: "https://www.instagram.com/prestigekm7/",
  },
];

export default function LocationsAndShipping() {
  return (
    <>
      <section id="envios" className="border-y border-carbon-border bg-carbon-card/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-carbon-border bg-carbon space-y-2.5">
            <Truck className="w-6 h-6 text-gold" />
            <h3 className="font-bold text-white text-base">Envíos a Todo Paraguay</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Delivery rápido en el día para Ciudad del Este, Presidente Franco y Hernandarias. Encomiendas seguras a Asunción y todo el interior.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-carbon-border bg-carbon space-y-2.5">
            <CreditCard className="w-6 h-6 text-gold" />
            <h3 className="font-bold text-white text-base">Medios de Pago Flexibles</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Aceptamos transferencias bancarias, pago con QR, efectivo en guaraníes/reales/dólares y tarjetas en nuestras tiendas físicas.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-carbon-border bg-carbon space-y-2.5">
            <RefreshCw className="w-6 h-6 text-gold" />
            <h3 className="font-bold text-white text-base">Asesoramiento de Talles</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              ¿Dudas con el corte baggy o boxy? Escríbenos por WhatsApp antes del envío y te pasamos las medidas exactas de cada prenda.
            </p>
          </div>
        </div>
      </section>

      <section id="sucursales" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Visítanos en CDE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Nuestras Sucursales
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => (
            <div
              key={branch.name}
              className="p-6 rounded-2xl border border-carbon-border bg-carbon-card flex flex-col justify-between space-y-5 hover:border-gold/40 transition-all"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-gold/15 text-gold border border-gold/30">
                  {branch.tag}
                </span>
                <h3 className="text-lg font-extrabold text-white">{branch.name}</h3>
                <p className="text-sm text-zinc-400 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  {branch.city}
                </p>
                <p className="text-sm text-zinc-400 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  {branch.hours}
                </p>
              </div>

              <div className="pt-2 flex gap-2">
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 border border-carbon-border hover:border-gold text-xs font-bold text-white py-2.5 px-3 rounded-xl transition-colors"
                >
                  Ubicación <ExternalLink className="w-3.5 h-3.5 text-gold" />
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hola! Quiero la ubicación exacta de ${branch.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-gold/15 hover:bg-gold hover:text-carbon text-gold text-xs font-bold py-2.5 px-3.5 rounded-xl transition-colors"
                >
                  Pedir Pin
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
