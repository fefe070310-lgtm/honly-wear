"use client";

import { useState } from "react";
import { User, Package, MapPin, Settings, LogOut, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function UserAccountPage() {
    const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'address'>('profile');

    return (
        <div className="container mx-auto px-4 sm:px-8 py-12 md:py-24">
            <header className="mb-12">
                <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Minha Conta</h1>
                <p className="text-muted-foreground">Bem-vindo(a) de volta! Gerencie seu perfil, pedidos e endereços.</p>
            </header>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar Menu */}
                <aside className="w-full md:w-72 shrink-0">
                    <nav className="flex flex-col gap-2 p-1 bg-secondary/20 rounded-sm border border-border/50">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`flex items-center gap-4 px-6 py-4 rounded-sm transition-all text-sm font-bold uppercase tracking-widest ${activeTab === 'profile' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            <User className="w-5 h-5" /> Meu Perfil
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`flex items-center gap-4 px-6 py-4 rounded-sm transition-all text-sm font-bold uppercase tracking-widest ${activeTab === 'orders' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            <Package className="w-5 h-5" /> Meus Pedidos
                        </button>
                        <button
                            onClick={() => setActiveTab('address')}
                            className={`flex items-center gap-4 px-6 py-4 rounded-sm transition-all text-sm font-bold uppercase tracking-widest ${activeTab === 'address' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            <MapPin className="w-5 h-5" /> Endereços
                        </button>
                        <div className="h-px bg-border/50 my-2"></div>
                        <Link href="/" className="flex items-center gap-4 px-6 py-4 rounded-sm transition-all text-sm font-bold uppercase tracking-widest text-red-500 hover:bg-red-50">
                            <LogOut className="w-5 h-5" /> Sair
                        </Link>
                    </nav>
                </aside>

                {/* Content Area */}
                <main className="flex-1">
                    {activeTab === 'profile' && (
                        <section className="bg-background border border-border/50 p-8 md:p-12 animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="font-serif text-3xl font-bold mb-8">Informações de Login</h2>
                            <form className="space-y-6 max-w-xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold uppercase tracking-widest mb-2">Nome Completo</label>
                                        <input defaultValue="Usuário Holy Wear" className="w-full p-4 bg-secondary/10 border border-border rounded-sm focus:outline-none focus:border-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest mb-2">E-mail</label>
                                        <input defaultValue="usuario@exemplo.com" className="w-full p-4 bg-secondary/10 border border-border rounded-sm focus:outline-none focus:border-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest mb-2">Telefone</label>
                                        <input defaultValue="(11) 99999-9999" className="w-full p-4 bg-secondary/10 border border-border rounded-sm focus:outline-none focus:border-primary" />
                                    </div>
                                </div>
                                <button className="bg-black text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-black/80 transition">
                                    Salvar Alterações
                                </button>
                            </form>
                        </section>
                    )}

                    {activeTab === 'orders' && (
                        <section className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="font-serif text-3xl font-bold mb-8">Histórico de Pedidos</h2>
                            <div className="space-y-4">
                                {/* Mock Order Item */}
                                <div className="bg-background border border-border/50 p-6 flex flex-col sm:flex-row justify-between items-center gap-6 group hover:border-primary transition-colors">
                                    <div className="flex items-center gap-6 w-full">
                                        <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-sm text-primary">
                                            <ShoppingBag className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <p className="font-bold">Pedido #HW-8472</p>
                                            <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Status: <span className="text-green-600 font-bold">Entregue</span></p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end shrink-0 w-full sm:w-auto">
                                        <p className="font-bold text-lg mb-1">R$ 259,90</p>
                                        <p className="text-xs text-muted-foreground">Em 22 de Fevereiro, 2026</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors hidden sm:block" />
                                </div>

                                <div className="py-20 text-center border-2 border-dashed border-border/50 rounded-sm">
                                    <p className="text-muted-foreground">Você ainda não tem outros pedidos realizados.</p>
                                    <Link href="/produtos" className="inline-block mt-4 text-primary font-bold hover:underline">Ir para a Loja</Link>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === 'address' && (
                        <section className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="font-serif text-3xl font-bold mb-8">Meus Endereços</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="border border-primary bg-primary/5 p-8 rounded-sm relative">
                                    <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest bg-primary text-primary-foreground px-2 py-1 rounded-sm">Padrão</span>
                                    <h3 className="font-bold uppercase tracking-wider mb-4">Principal</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Rua Maria das Dores, 123<br />
                                        Jardim Paulista<br />
                                        São Paulo - SP<br />
                                        CEP: 01234-567
                                    </p>
                                    <button className="mt-6 text-xs font-bold uppercase tracking-widest text-primary hover:underline">Editar Endereço</button>
                                </div>
                                <button className="border-2 border-dashed border-border rounded-sm flex flex-col items-center justify-center gap-2 p-8 hover:bg-secondary/20 transition-all text-muted-foreground">
                                    <Plus className="w-6 h-6" />
                                    <span className="text-xs font-bold uppercase tracking-widest">Adicionar Novo</span>
                                </button>
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
}

function Plus({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    )
}
