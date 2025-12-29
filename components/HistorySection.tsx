export default function HistorySection() {
    return (
        <section id="sobre" className="py-24 bg-cream-100/50">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span className="text-gold-500 uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
                        Tradição & Cultura
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 mb-8">
                        A História das Rendeiras da Prainha
                    </h2>

                    <div className="space-y-6 text-lg text-charcoal-900/80 leading-relaxed font-light">
                        <p>
                            A Prainha de Aquiraz é reconhecida mundialmente como um dos maiores e mais importantes polos de renda de bilro do Ceará. Aqui, a arte não é apenas um ofício, mas uma herança preciosa passada de mãe para filha há gerações.
                        </p>
                        <p>
                            Sentadas em frente ao mar ou nas varandas de casa, nossas rendeiras comandam suas almofadas com agilidade impressionante. O som característico do bater dos bilros de madeira é a trilha sonora da nossa comunidade.
                        </p>
                        <p>
                            Cada peça da <strong>Rendas da Mariazinha</strong> carrega essa ancestralidade, feita com amor e dedicação para encantar o Brasil e o Mundo.
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="w-24 h-1 bg-gold-400 opacity-60"></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="relative h-[300px] w-full rounded-2xl overflow-hidden shadow-lg transform md:translate-y-8">
                        <img
                            src="/images/making_of_green.png"
                            alt="Processo de produção da renda"
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="relative h-[300px] w-full rounded-2xl overflow-hidden shadow-lg transform md:-translate-y-8 border-4 border-white">
                        <img
                            src="/images/mariazinha_portrait.jpg"
                            alt="Rendeira Mariazinha"
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
