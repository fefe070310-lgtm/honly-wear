"use client";

import { useCartStore, useHydratedCart } from "@/store/useCartStore";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
    const isHydrated = useHydratedCart();

    if (!isHydrated) return <div className="min-h-[50vh] flex items-center justify-center">Carregando carrinho...</div>;

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12 md:py-24">
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-10">Seu Carrinho</h1>

            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 bg-secondary/30 rounded-sm">
                    <p className="text-muted-foreground text-lg mb-8">Seu carrinho está vazio.</p>
                    <Link href="/produtos" className="bg-primary text-primary-foreground px-8 py-4 font-bold tracking-wider uppercase transition-all hover:scale-[1.02]">
                        Explorar Coleção
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Items List */}
                    <div className="w-full lg:w-2/3 flex flex-col gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-4 border border-border/50 items-center justify-between">
                                <div className="flex gap-6 items-center flex-1 w-full">
                                    <div className="w-24 h-24 bg-muted relative rounded-sm overflow-hidden shrink-0 flex items-center justify-center">
                                        {item.imageUrl && (item.imageUrl.startsWith('/') || item.imageUrl.startsWith('http')) ? (
                                            <Image
                                                src={item.imageUrl}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <ShoppingBag className="w-8 h-8 opacity-20" />
                                        )}
                                    </div>

                                    <div className="flex flex-col">
                                        <Link href={`/produtos/${item.productId}`} className="font-bold hover:text-primary transition-colors">
                                            {item.name}
                                        </Link>
                                        <div className="text-sm text-muted-foreground mt-1 flex gap-2">
                                            {item.size && <span>Tam: {item.size}</span>}
                                            {item.size && item.color && <span>|</span>}
                                            {item.color && (
                                                <span className="flex items-center gap-1">
                                                    Cor: <div className="w-3 h-3 rounded-full border border-border" style={{ backgroundColor: item.color }}></div>
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 justify-between w-full sm:w-auto">
                                    <div className="flex items-center border border-border rounded-sm">
                                        <button
                                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            className="px-3 py-2 hover:bg-muted transition-colors"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="px-3 py-2 hover:bg-muted transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="font-bold text-lg w-24 text-right">
                                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-muted-foreground hover:text-red-500 transition-colors p-2"
                                        title="Remover"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-secondary/20 p-8 border border-border/50 sticky top-28">
                            <h2 className="font-bold text-xl uppercase tracking-wider mb-6 border-b border-border pb-4">Resumo do Pedido</h2>

                            <div className="flex justify-between items-center mb-4 text-muted-foreground">
                                <span>Subtotal</span>
                                <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                            </div>

                            <div className="flex justify-between items-center mb-6 text-muted-foreground">
                                <span>Frete</span>
                                <span className="text-sm">Calculado no checkout</span>
                            </div>

                            <div className="flex justify-between items-center mb-8 font-bold text-xl border-t border-border pt-4">
                                <span>Total</span>
                                <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                            </div>

                            <Link href="/checkout" className="w-full bg-primary text-primary-foreground py-4 flex items-center justify-center gap-2 font-bold tracking-wider uppercase transition-all hover:scale-[1.02] hover:bg-primary/90">
                                Finalizar Compra <ArrowRight className="w-5 h-5" />
                            </Link>

                            <div className="mt-4 text-center">
                                <Link href="/produtos" className="text-sm border-b border-border hover:border-primary hover:text-primary transition-all pb-0.5">
                                    Continuar comprando
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
