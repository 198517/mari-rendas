import Image from "next/image";

export default function LocationSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image Column */}
                    <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-cream-100">
                        <Image
                            src="/images/location_store.png"
                            alt="Centro das Rendeiras Luiza Távora - Fachada da Loja"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Text Column */}
                    <div className="text-center md:text-left">
                        <h2 className="font-serif text-4xl text-charcoal-900 mb-6">
                            Visite Nossa Loja
                        </h2>
                        <div className="w-20 h-1 bg-gold-500 mx-auto md:mx-0 mb-8" />

                        <p className="text-lg text-charcoal-900/80 mb-2 font-medium">
                            Centro das Rendeiras Luiza Távora
                        </p>

                        <address className="not-italic text-charcoal-900/60 leading-relaxed mb-8">
                            R. Dr. Mario Gabel, 232-432 <br />
                            Lot. Parque das Fontes <br />
                            Aquiraz - CE <br />
                            CEP: 61700-000
                        </address>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=R.+Dr.+Mario+Gabel,+232-432+-+Lot.+Parque+das+Fontes,+Aquiraz+-+CE"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block border border-charcoal-900 px-8 py-3 text-sm uppercase tracking-widest hover:bg-charcoal-900 hover:text-white transition-colors"
                        >
                            Ver no Mapa
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
