import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-md border-b border-white/20">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="font-serif text-2xl md:text-3xl text-charcoal-900 tracking-tight">
                    Rendas da <span className="text-gold-500 italic">Mariazinha</span>
                </Link>

                <div className="hidden md:flex space-x-8 font-sans text-sm tracking-wide text-charcoal-900/80 uppercase">
                    <Link href="/" className="hover:text-gold-500 transition-colors">Início</Link>
                    <Link href="#colecao" className="hover:text-gold-500 transition-colors">Coleção</Link>
                    <Link href="#sobre" className="hover:text-gold-500 transition-colors">Sobre Nós</Link>
                    <Link href="#contato" className="hover:text-gold-500 transition-colors">Contato</Link>
                </div>

                <a
                    href="https://wa.me/5585985272120"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:flex items-center gap-2 bg-green-600 text-white px-6 py-2 text-sm uppercase tracking-wider hover:bg-green-700 transition-colors rounded-full font-bold"
                >
                    <span>WhatsApp</span>
                </a>
            </div>
        </nav>
    );
}
