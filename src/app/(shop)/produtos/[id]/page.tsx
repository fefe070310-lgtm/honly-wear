import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductInteraction from "@/components/products/ProductInteraction";
import { ShoppingCart, Star, Heart, Share2, Ruler } from "lucide-react";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const product = await prisma.product.findUnique({
        where: { id },
    });

    if (!product) {
        notFound();
    }

    const sizes = product.sizes ? JSON.parse(product.sizes) : [];
    const colors = product.colors ? JSON.parse(product.colors) : [];

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12 md:py-24">
            <div className="flex flex-col md:flex-row gap-16 lg:gap-24">

                {/* Left: Images */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    <div className="relative aspect-[4/5] bg-secondary border border-border/50 rounded-sm flex items-center justify-center">
                        {product.imageUrl && (product.imageUrl.startsWith('/') || product.imageUrl.startsWith('http')) ? (
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-2 opacity-30">
                                <ShoppingCart className="w-12 h-12" />
                                <span className="font-serif text-sm">Holy Wear Premium</span>
                            </div>
                        )}
                    </div>
                    {/* MOCK: Thumbnails */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="aspect-square bg-muted rounded-sm border-2 border-primary cursor-pointer"></div>
                        <div className="aspect-square bg-muted rounded-sm border border-border cursor-pointer opacity-50 hover:opacity-100 transition"></div>
                    </div>
                </div>

                {/* Right: Info */}
                <div className="w-full md:w-1/2 flex flex-col">
                    <nav className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
                        <Link href="/" className="hover:text-primary transition">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/produtos" className="hover:text-primary transition">{product.category}</Link>
                    </nav>

                    <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">{product.name}</h1>
                    <p className="text-2xl font-bold text-primary mb-6">R$ {product.price.toFixed(2).replace('.', ',')}</p>

                    {/* MOCK: Reviews */}
                    <div className="flex items-center gap-2 mb-8 text-sm">
                        <div className="flex text-primary">
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                        </div>
                        <span className="text-muted-foreground">(42 avaliações)</span>
                    </div>

                    <p className="text-base text-muted-foreground leading-relaxed mb-8">
                        {product.description}
                    </p>

                    {product.verseReference && (
                        <div className="bg-secondary p-6 mb-8 border-l-4 border-primary italic">
                            <span className="text-sm uppercase tracking-widest font-bold block mb-2 text-primary">Inspiração</span>
                            "{product.verseReference}"
                        </div>
                    )}

                    <hr className="border-border my-8" />

                    <ProductInteraction
                        productId={product.id}
                        productName={product.name}
                        price={product.price}
                        stock={product.stock}
                        sizes={sizes}
                        colors={colors}
                        imageUrl={product.imageUrl ?? undefined}
                    />

                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <button className="flex-1 py-4 flex items-center justify-center border border-border rounded-sm hover:bg-secondary hover:text-secondary-foreground transition-all gap-2 font-bold uppercase tracking-wider text-sm">
                            <Heart className="w-5 h-5" /> Adicionar aos Favoritos
                        </button>
                    </div>


                    <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground font-semibold">
                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> Em estoque ({product.stock})</span>
                        <span>|</span>
                        <button className="flex items-center gap-2 hover:text-primary transition"><Share2 className="w-4 h-4" /> Compartilhar</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
