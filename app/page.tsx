import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import LocationSection from "@/components/LocationSection";
import HistorySection from "@/components/HistorySection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HistorySection />
      <ProductGrid />
      <LocationSection />

      <footer id="contato" className="bg-charcoal-900 text-cream-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="font-serif text-2xl mb-6">Rendas da Mariazinha</h4>
            <p className="max-w-sm font-light opacity-80 mb-6">
              Levando a arte e a tradição da renda de bilro da Prainha de Aquiraz para todo o Brasil e o Exterior. Peças únicas, feitas à mão por artesãs talentosas.
            </p>
            <address className="not-italic opacity-60 text-sm">
              R. Dr. Mario Gabel, 232-432 - Lot. Parque das Fontes<br />
              Aquiraz - CE
            </address>
          </div>
          <div className="text-right">
            <h5 className="uppercase tracking-widest text-sm mb-6 opacity-60">Contato</h5>
            <p className="text-sm tracking-wide">
              <a href="mailto:mariaprainha@hotmail.com" className="hover:text-gold-400 transition-colors">
                mariaprainha@hotmail.com
              </a>
            </p>
            <p>Instagram: @mari.alimarocha</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
