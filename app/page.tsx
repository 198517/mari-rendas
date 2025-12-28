import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProductGrid />

      <footer id="contato" className="bg-charcoal-900 text-cream-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="font-serif text-2xl mb-6">Mari. Rendas</h4>
            <p className="max-w-sm font-light opacity-80">
              Levando a arte e a tradição da renda renascença para todo o Brasil. Peças únicas, feitas à mão por artesãs talentosas.
            </p>
          </div>
          <div className="text-right">
            <h5 className="uppercase tracking-widest text-sm mb-6 opacity-60">Contato</h5>
            <p className="mb-2">vendas@marirendas.com.br</p>
            <p>Instagram: @mari.alimarocha</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
