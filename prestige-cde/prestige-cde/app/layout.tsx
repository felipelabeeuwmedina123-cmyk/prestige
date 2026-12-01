import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "PRESTIGE | Tienda Urbana CDE - PY",
  description:
    "Prendas en tendencia, cortes baggy, básicos urbanos y perfumería importada en Ciudad del Este. Envíos a todo Paraguay.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased selection:bg-gold selection:text-carbon">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
