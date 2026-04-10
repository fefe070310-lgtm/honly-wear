import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ChevronLeft } from "lucide-react";

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const product = await prisma.product.findUnique({
        where: { id },
    });

    if (!product) {
        notFound();
    }

    const sizes = product.sizes ? JSON.parse(product.sizes) : [];

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12">
            <Link
                href="/colecao"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Voltar para Coleção
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                {/* Product Images */}
                <div className="flex flex-col gap-4">
                    <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                        {product.imageUrl ? (
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground italic">
                                Sem imagem
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Details */}
                <div className="flex flex-col">
                    <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-bold mb-4">
                        {product.category}
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-6 leading-tight">
                        {product.name}
                    </h1>
                    <p className="text-2xl font-bold text-primary mb-10">
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(product.price)}
                    </p>

                    <div className="border-t border-border pt-10 pb-10 flex flex-col gap-8">
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Descrição</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {sizes.length > 0 && (
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Selecione o Tamanho</h3>
                                <div className="flex flex-wrap gap-3">
                                    {sizes.map((size: string) => (
                                        <button
                                            key={size}
                                            className="w-14 h-14 border border-border flex items-center justify-center text-sm font-bold hover:border-primary hover:text-primary transition-all duration-300"
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-4">
                            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-5 font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-primary/20">
                                <ShoppingBag className="w-5 h-5" />
                                Adicionar ao Carrinho
                            </button>
                        </div>
                    </div>

                    <div className="mt-auto border-t border-border pt-8 text-[11px] text-muted-foreground/60 tracking-widest uppercase flex flex-col gap-2">
                        <p>• Entrega Segura em todo o Brasil</p>
                        <p>• Primeira Troca Grátis</p>
                        <p>• Qualidade Premium 100% Algodão</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
