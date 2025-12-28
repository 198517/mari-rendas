import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-md border-b border-white/20">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="font-serif text-3xl text-charcoal-900 tracking-tight">
                    Mari<span className="text-gold-500">.</span> Rendas
                </Link>

                <div className="hidden md:flex space-x-8 font-sans text-sm tracking-wide text-charcoal-900/80 uppercase">
                    <Link href="/" className="hover:text-gold-500 transition-colors">Início</Link>
                    <Link href="#colecao" className="hover:text-gold-500 transition-colors">Coleção</Link>
                    <Link href="#sobre" className="hover:text-gold-500 transition-colors">Sobre</Link>
                    <Link href="#contato" className="hover:text-gold-500 transition-colors">Contato</Link>
                </div>

                <button className="hidden md:block bg-charcoal-900 text-cream-50 px-6 py-2 text-sm uppercase tracking-wider hover:bg-gold-500 transition-colors">
                    Comprar
                </button>
            </div>
        </nav>
    );
}
