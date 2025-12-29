import Image from "next/image";

const products = [
    // Row 1 & 2
    {
        id: 1,
        name: "Coleção Moda & Cores",
        category: "Vestuário",
        image: "/images/colorful_top_v2.png",
        span: "md:col-span-2 md:row-span-2",
    },
    {
        id: 2,
        name: "Vestidos Exclusivos",
        category: "Moda Praia & Casual",
        image: "/images/product_yellow_dress.jpg",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 3,
        name: "Linha Bebê",
        category: "Infantil",
        image: "/images/pink_booties_v2.png",
        span: "md:col-span-1 md:row-span-1",
    },

    // Row 3
    {
        id: 4,
        name: "Almofadas & Decoração",
        category: "Casa",
        image: "/images/beige_cushion.jpg",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 5,
        name: "Panos de Prato",
        category: "Casa & Decor",
        image: "/images/colorful_purses.jpg",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 6,
        name: "Renda Azul Marinho",
        category: "Vestuário",
        image: "/images/blue_lace_v2.png",
        span: "md:col-span-1 md:row-span-1",
    },

    // Row 4 & 5 (Verticals)
    {
        id: 7,
        name: "Mesa Posta Brasil",
        category: "Decoração",
        image: "/images/decor_mix.png",
        span: "md:col-span-1 md:row-span-2",
    },
    {
        id: 10,
        name: "Blusa Preta de Renda",
        category: "Vestuário",
        image: "/images/black_dress_mariazinha.png",
        span: "md:col-span-1 md:row-span-2",
    },
    {
        id: 15,
        name: "Vestido ZigZag Tropical",
        category: "Moda Praia",
        image: "/images/colorful_zigzag_dress.png",
        span: "md:col-span-1 md:row-span-2",
    },

    // Row 6
    {
        id: 8,
        name: "Elegância em Cores",
        category: "Vestuário",
        image: "/images/silver_lace_top.jpg",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 9,
        name: "Vestido Longo Dourado",
        category: "Vestuário",
        image: "/images/yellow_long_dress.png",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 11,
        name: "Arte do Bilro",
        category: "Bastidores",
        image: "/images/bilro_pins_closeup.png",
        span: "md:col-span-1 md:row-span-1",
    },

    // Row 7

    {
        id: 12,
        name: "Blusa Rosa & Branca",
        category: "Vestuário",
        image: "/images/pink_white_top.png",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 13,
        name: "Saida de Praia Colorido",
        category: "Moda Praia",
        image: "/images/brown_lace_top.png",
        span: "md:col-span-1 md:row-span-1",
    },
    {
        id: 16,
        name: "Renda de Bilro Exclusiva",
        category: "Vestuário",
        image: "/images/model_colorful_dress.png",
        span: "md:col-span-1 md:row-span-1",
    },
];

export default function ProductGrid() {
    return (
        <section id="colecao" className="py-24 bg-cream-50 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 mb-4">
                        Nossa Coleção
                    </h2>
                    <div className="w-24 h-1 bg-gold-500 mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[500px] grid-flow-dense">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className={`group relative h-full overflow-hidden ${product.span} border border-gold-200/20 shadow-xl bg-white`}
                        >
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />

                            <div className="absolute bottom-0 left-0 p-8 w-full text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                                <p className="text-xs uppercase tracking-widest mb-2 opacity-90 text-gold-200">{product.category}</p>
                                <div className="flex justify-between items-end">
                                    <h3 className="font-serif text-2xl drop-shadow-md">{product.name}</h3>
                                    {/* Price removed at user request */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
