import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import LocationsAndShipping from "@/components/LocationsAndShipping";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-carbon text-zinc-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Catalog />
        <LocationsAndShipping />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
