"use client";

import { useCartStore, useHydratedCart } from "@/store/useCartStore";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCartStore();
    const isHydrated = useHydratedCart();
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');

    if (!isHydrated) return <div className="min-h-screen flex items-center justify-center">Carregando checkout...</div>;

    if (items.length === 0 && step !== 4) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h1 className="font-serif text-3xl font-bold mb-4">Carrinho Vazio</h1>
                <Link href="/produtos" className="text-primary hover:underline">Voltar para a loja</Link>
            </div>
        );
    }

    const handleNext = () => setStep(prev => prev + 1);

    const handleFinish = () => {
        // Mock finish
        setStep(4);
        clearCart();
    };

    return (
        <div className="min-h-screen bg-secondary/10 pb-24">

            {/* Header minimalista para focar na conversão */}
            <div className="bg-background border-b border-border/50 py-6 mb-12">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <Link href="/carrinho" className="text-muted-foreground hover:text-primary transition flex items-center gap-2">
                        <ArrowLeft className="w-5 h-5" /> Voltar ao Carrinho
                    </Link>
                    <div className="font-serif text-2xl font-bold text-primary">HOLY WEAR</div>
                    <div className="flex items-center text-sm font-bold text-green-600 gap-2">
                        <Lock className="w-4 h-4" /> Pagamento Seguro
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-5xl">
                {step === 4 ? (
                    <div className="bg-background p-12 text-center rounded-sm border border-border shadow-sm max-w-2xl mx-auto">
                        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
                        <h1 className="font-serif text-4xl font-bold mb-4">Pedido Confirmado!</h1>
                        <p className="text-muted-foreground mb-8">
                            Amém! Seu pedido #HW-{Math.floor(Math.random() * 10000)} foi recebido com sucesso.
                            Enviamos todas as atualizações para o seu e-mail.
                        </p>
                        <Link href="/produtos" className="bg-primary text-primary-foreground px-8 py-4 font-bold tracking-wider uppercase transition-all hover:bg-primary/90">
                            Continuar Comprando
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">

                        {/* Steps Form */}
                        <div className="flex-1">
                            <h2 className="text-3xl font-serif font-bold mb-8">Finalizar Compra</h2>

                            <div className="space-y-6">
                                {/* Step 1: Identificação */}
                                <div className={`p-8 border rounded-sm transition-all ${step === 1 ? 'border-primary shadow-sm bg-background' : 'border-border bg-secondary/30'}`}>
                                    <h3 className="text-xl font-bold uppercase tracking-wider mb-6 flex items-center gap-4">
                                        <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${step === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>1</span>
                                        Identificação
                                    </h3>
                                    {step === 1 && (
                                        <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-4">
                                            <input required type="email" placeholder="Seu melhor e-mail" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                            <input required type="text" placeholder="Nome completo" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                            <input required type="text" placeholder="CPF" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />

                                            <button type="submit" className="mt-6 bg-black text-white w-full py-4 font-bold uppercase tracking-wider hover:bg-black/80 transition">
                                                Continuar para Entrega
                                            </button>
                                        </form>
                                    )}
                                </div>

                                {/* Step 2: Entrega */}
                                <div className={`p-8 border rounded-sm transition-all ${step === 2 ? 'border-primary shadow-sm bg-background' : 'border-border bg-secondary/30'}`}>
                                    <h3 className="text-xl font-bold uppercase tracking-wider mb-6 flex items-center gap-4">
                                        <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${step === 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>2</span>
                                        Entrega
                                    </h3>
                                    {step === 2 && (
                                        <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-4">
                                            <input required type="text" placeholder="CEP" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />

                                            <div className="flex gap-4">
                                                <input required type="text" placeholder="Rua / Avenida" className="w-2/3 p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                                <input required type="text" placeholder="Número" className="w-1/3 p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                            </div>

                                            <button type="submit" className="mt-6 bg-black text-white w-full py-4 font-bold uppercase tracking-wider hover:bg-black/80 transition">
                                                Continuar para Pagamento
                                            </button>
                                        </form>
                                    )}
                                </div>

                                {/* Step 3: Pagamento */}
                                <div className={`p-8 border rounded-sm transition-all ${step === 3 ? 'border-primary shadow-sm bg-background' : 'border-border bg-secondary/30'}`}>
                                    <h3 className="text-xl font-bold uppercase tracking-wider mb-6 flex items-center gap-4">
                                        <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${step === 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>3</span>
                                        Pagamento
                                    </h3>
                                    {step === 3 && (
                                        <form onSubmit={(e) => { e.preventDefault(); handleFinish(); }} className="space-y-6">

                                            <div className="grid grid-cols-2 gap-4 mb-6">
                                                <label className={`border p-4 rounded-sm cursor-pointer flex items-center gap-3 transition ${paymentMethod === 'pix' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'}`}>
                                                    <input type="radio" name="payment" checked={paymentMethod === 'pix'} onChange={() => setPaymentMethod('pix')} className="accent-primary" />
                                                    <span className="font-bold uppercase text-sm tracking-widest">PIX (5% OFF)</span>
                                                </label>
                                                <label className={`border p-4 rounded-sm cursor-pointer flex items-center gap-3 transition ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'}`}>
                                                    <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-primary" />
                                                    <span className="font-bold uppercase text-sm tracking-widest">Cartão</span>
                                                </label>
                                            </div>

                                            {paymentMethod === 'pix' ? (
                                                <div className="bg-secondary/20 p-6 rounded-sm text-center border border-dashed border-border">
                                                    <p className="text-sm text-muted-foreground mb-2">Um código QR será gerado após o checkout.</p>
                                                    <p className="font-bold text-lg text-primary">Ganhe R$ {(totalPrice * 0.05).toFixed(2).replace('.', ',')} de desconto!</p>
                                                </div>
                                            ) : (
                                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                    <input required type="text" placeholder="Número do Cartão" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                                    <input required type="text" placeholder="Nome Impresso no Cartão" className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                                    <div className="flex gap-4">
                                                        <input required type="text" placeholder="Validade (MM/AA)" className="w-1/2 p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                                        <input required type="text" placeholder="CVV" className="w-1/2 p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition" />
                                                    </div>
                                                    <select className="w-full p-4 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition appearance-none">
                                                        <option>Em até 3x de R$ {(totalPrice / 3).toFixed(2).replace('.', ',')} sem juros</option>
                                                        <option>1x de R$ {totalPrice.toFixed(2).replace('.', ',')} à vista</option>
                                                    </select>
                                                </div>
                                            )}

                                            <button type="submit" className="mt-6 bg-primary text-primary-foreground w-full py-6 font-bold uppercase tracking-widest text-lg hover:bg-primary/90 transition shadow-lg hover:scale-[1.01]">
                                                Finalizar Pedido Agora
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>


                        {/* Order Summary */}
                        <div className="w-full lg:w-[400px]">
                            <div className="bg-background p-8 border border-border rounded-sm shadow-sm sticky top-28">
                                <h3 className="font-serif font-bold text-xl mb-6">Resumo da Compra</h3>

                                <div className="space-y-4 mb-6">
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-4 text-sm border-b border-border/50 pb-4">
                                            <div className="w-16 h-16 bg-secondary shrink-0 rounded-sm overflow-hidden relative flex items-center justify-center">
                                                {item.imageUrl && (item.imageUrl.startsWith('/') || item.imageUrl.startsWith('http')) ? (
                                                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                                                ) : (
                                                    <ShoppingBag className="w-6 h-6 opacity-20" />
                                                )}
                                            </div>
                                            <div className="flex-1 flex justify-between">
                                                <div>
                                                    <p className="font-bold line-clamp-1">{item.name}</p>
                                                    <p className="text-muted-foreground mt-1 text-xs">Qtd: {item.quantity} | Tam: {item.size || 'Un'}</p>
                                                </div>
                                                <div className="font-bold">
                                                    R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 text-sm text-muted-foreground mb-6">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                                    </div>
                                    {step > 1 && (
                                        <div className="flex justify-between text-green-600 font-semibold">
                                            <span>Frete Fixo Flex</span>
                                            <span>Grátis</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between items-center pt-6 border-t border-border font-bold text-2xl">
                                    <span>Total</span>
                                    <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                )
                }
            </div >
        </div >
    );
}
