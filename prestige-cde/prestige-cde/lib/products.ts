export type Category =
  | "Todo"
  | "Jeans & Baggy"
  | "Remeras & Polos"
  | "Perfumes & Decants"
  | "Conjuntos & Abrigos";

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, "Todo">;
  priceGs: number;
  badge?: string;
  sizes: string[];
  description: string;
  accentGradient: string;
}

export const WHATSAPP_NUMBER = "595974136061";

export const PRODUCTS: Product[] = [
  {
    id: "baggy-double-zip",
    name: "Jean Baggy Double Zip",
    category: "Jeans & Baggy",
    priceGs: 230000,
    badge: "MÁS VENDIDO",
    sizes: ["38", "40", "42", "44"],
    description: "Corte baggy relajado con cierres laterales metálicos de doble vía y denim pesado premium.",
    accentGradient: "from-zinc-800 via-neutral-900 to-black",
  },
  {
    id: "loose-fit-celeste",
    name: "Jean Loose Fit Ice Blue",
    category: "Jeans & Baggy",
    priceGs: 210000,
    badge: "NUEVO DROP",
    sizes: ["38", "40", "42", "44"],
    description: "Lavado celeste hielo de caída amplia, ideal para combinar con sneakers chunky o remeras boxy.",
    accentGradient: "from-slate-800 via-zinc-900 to-black",
  },
  {
    id: "cargo-tactical-black",
    name: "Pantalón Cargo Street Black",
    category: "Jeans & Baggy",
    priceGs: 220000,
    sizes: ["38", "40", "42", "44"],
    description: "Bolsillos cargo laterales de gran capacidad, ajuste en botamanga y tela gabardina reforzada.",
    accentGradient: "from-neutral-800 via-stone-900 to-black",
  },
  {
    id: "polo-tejido-white",
    name: "Polo Tejido Minimal Off-White",
    category: "Remeras & Polos",
    priceGs: 165000,
    badge: "TENDENCIA",
    sizes: ["S", "M", "L", "XL"],
    description: "Tejido punto respirable de corte limpio y cuello estructurado para un look urbano elegante.",
    accentGradient: "from-stone-700 via-zinc-900 to-black",
  },
  {
    id: "remera-boxy-heavy",
    name: "Remera Boxy Fit Heavyweight 260g",
    category: "Remeras & Polos",
    priceGs: 135000,
    sizes: ["S", "M", "L", "XL"],
    description: "Algodón peruano de alto gramaje, hombros caídos y cuello rib grueso que no se deforma.",
    accentGradient: "from-zinc-800 via-zinc-950 to-black",
  },
  {
    id: "khamrah-100ml",
    name: "Lattafa Khamrah EDP 100ml",
    category: "Perfumes & Decants",
    priceGs: 260000,
    badge: "IMPORTADO",
    sizes: ["100ml Sellado"],
    description: "Fragancia árabe original con notas dulces especiadas de canela, dátiles y vainilla de larga duración.",
    accentGradient: "from-amber-900/40 via-zinc-900 to-black",
  },
  {
    id: "decant-seleccion-arabe",
    name: "Decant Selección Árabe / Diseñador",
    category: "Perfumes & Decants",
    priceGs: 65000,
    badge: "DECANTS",
    sizes: ["5ml (75 sprays)", "10ml (150 sprays)"],
    description: "Atomizador de vidrio recargable extraído directo de botella original. Ideal para probar o llevar encima.",
    accentGradient: "from-yellow-900/35 via-zinc-900 to-black",
  },
  {
    id: "conjunto-urban-luxury",
    name: "Conjunto Oversize Prestige Edition",
    category: "Conjuntos & Abrigos",
    priceGs: 290000,
    badge: "EDICIÓN LIMITADA",
    sizes: ["S", "M", "L", "XL"],
    description: "Set completo de dos piezas en algodón premium con caída estructurada y terminaciones de alta gama.",
    accentGradient: "from-amber-950/50 via-neutral-900 to-black",
  },
];

export function formatGs(amount: number): string {
  return `Gs. ${amount.toLocaleString("es-PY")}`;
}
