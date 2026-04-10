import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";

export default async function CollectionPage() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12">
            <div className="flex flex-col items-center mb-16">
                <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Nossas Peças</h1>
                <p className="text-muted-foreground max-w-xl text-center">
                    Cada costura, cada detalhe e cada estampa são pensados para refletir a glória e o propósito que você carrega.
                </p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-muted-foreground mb-4">Nenhum produto encontrado na coleção.</p>
                    <p className="text-sm font-light">Estamos preparando algo especial para você.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/produto/${product.id}`}
                            className="group flex flex-col"
                        >
                            <div className="relative aspect-[4/5] bg-muted overflow-hidden mb-6">
                                {product.imageUrl ? (
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-muted-foreground font-light italic">
                                        Sem imagem
                                    </div>
                                )}
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                            </div>

                            <div className="flex flex-col">
                                <span className="text-[10px] tracking-widest uppercase text-muted-foreground font-bold mb-1">
                                    {product.category}
                                </span>
                                <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
                                    {product.name}
                                </h3>
                                <p className="font-bold text-primary">
                                    {new Intl.NumberFormat("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                    }).format(product.price)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
