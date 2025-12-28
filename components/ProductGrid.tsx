import Image from "next/image";

const products = [
    {
        id: 1,
        name: "Toalha de Mesa Imperial",
        category: "Mesa Posta",
        price: "R$ 1.200,00",
        image: "/images/lace_tablecloth_styled_1766880894486.png", // Using generated image
        span: "md:col-span-2",
    },
    {
        id: 2,
        name: "Vestido Noiva Renascença",
        category: "Moda",
        price: "R$ 3.500,00",
        image: "/images/lace_dress_detail_1766880907827.png", // Using generated image
        span: "md:col-span-1",
    },
    // Reusing images for demo purposes to fill grid
    {
        id: 3,
        name: "Caminho de Mesa Floral",
        category: "Decoração",
        price: "R$ 450,00",
        image: "/images/hero_lace_texture_1766880881173.png",
        span: "md:col-span-1",
    },
    {
        id: 4,
        name: "Centro de Mesa Clássico",
        category: "Mesa Posta",
        price: "R$ 280,00",
        image: "/images/lace_tablecloth_styled_1766880894486.png",
        span: "md:col-span-2",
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className={`group relative h-[400px] overflow-hidden ${product.span}`}
                        >
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />

                            <div className="absolute bottom-0 left-0 p-8 w-full text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-xs uppercase tracking-widest mb-2 opacity-80">{product.category}</p>
                                <div className="flex justify-between items-end">
                                    <h3 className="font-serif text-2xl">{product.name}</h3>
                                    <span className="font-sans text-lg">{product.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
