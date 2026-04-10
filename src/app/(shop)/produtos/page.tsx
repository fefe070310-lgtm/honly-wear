import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export default async function ProductsPage() {
    const products = await prisma.product.findMany({
        orderBy: { isNewArrival: 'desc' },
    });

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12 md:py-24">
            {/* Categoria / Titulo */}
            <div className="mb-12 text-center md:text-left">
                <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">A Coleção Completa</h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Peças minimalistas feitas com propósito. Explore nossa linha de camisetas, moletons e acessórios premium para expressar sua fé em todos os momentos.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar com Filtros (Mock visual por enquanto) */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="sticky top-24 space-y-8">
                        <div>
                            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 border-b border-border pb-2">Categorias</h3>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li><Link href="#" className="hover:text-primary transition">Todos os Produtos</Link></li>
                                <li><Link href="#" className="hover:text-primary transition">Camisetas</Link></li>
                                <li><Link href="#" className="hover:text-primary transition">Moletons</Link></li>
                                <li><Link href="#" className="hover:text-primary transition">Acessórios</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 border-b border-border pb-2">Cores</h3>
                            <div className="flex flex-wrap gap-2">
                                <button className="w-8 h-8 rounded-full bg-black border border-border" aria-label="Preto"></button>
                                <button className="w-8 h-8 rounded-full bg-white border border-border" aria-label="Branco"></button>
                                <button className="w-8 h-8 rounded-full bg-[#D4AF37] border border-border" aria-label="Dourado"></button>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {products.length === 0 ? (
                        <div className="py-24 text-center text-muted-foreground">
                            Nenhum produto encontrado. Em breve lançaremos nossa coleção!
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <Link key={product.id} href={`/produtos/${product.id}`} className="group cursor-pointer">
                                    <div className="relative aspect-[4/5] bg-secondary mb-6 overflow-hidden flex items-center justify-center text-secondary-foreground rounded-sm">
                                        {(product.imageUrl && (product.imageUrl.startsWith('/') || product.imageUrl.startsWith('http'))) ? (
                                            <Image
                                                src={product.imageUrl}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 opacity-40">
                                                <ShoppingBag className="w-10 h-10" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-center px-4">Sem imagem</span>
                                            </div>
                                        )}

                                        {/* Badges */}
                                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                                            {product.isNewArrival && (
                                                <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 uppercase tracking-wider">Novo</span>
                                            )}
                                            {product.isBestSeller && (
                                                <span className="bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">Mais Vendido</span>
                                            )}
                                        </div>

                                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                                    <p className="text-primary font-bold">R$ {product.price.toFixed(2).replace('.', ',')}</p>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
