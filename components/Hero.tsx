import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/original_bilro.png"
                    alt="Almofada de Bilro Prainha de Aquiraz"
                    fill
                    className="object-cover opacity-80"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl px-4">
                <span className="block text-cream-50 uppercase tracking-[0.3em] mb-4 text-sm font-light drop-shadow-md">
                    Artesanato do Ceará
                </span>
                <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 drop-shadow-lg leading-tight">
                    A Tradição da Renda da <br />
                    <span className="italic">Prainha de Aquiraz - Ceará</span>
                </h1>
                <p className="text-cream-50 text-xl font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
                    Peças autênticas que trazem a história e delicadeza das rendeiras cearenses para você.
                </p>
                <div className="flex justify-center gap-4">
                    <a
                        href="#colecao"
                        className="bg-white text-charcoal-900 px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold-200 transition-colors"
                    >
                        Ver Coleção
                    </a>
                </div>
            </div>
        </section>
    );
}
