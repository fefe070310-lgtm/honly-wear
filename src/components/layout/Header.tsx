"use client";

import Link from 'next/link';
import { ShoppingBag, Search, Menu, User, ShieldCheck } from 'lucide-react';
import { useCartStore, useHydratedCart } from '@/store/useCartStore';
import { useTheme } from '@/components/ThemeProvider';

export default function Header() {
    const totalItems = useCartStore((state) => state.totalItems);
    const isHydrated = useHydratedCart();
    const theme = useTheme();

    return (
        <header className="sticky top-0 z-50 w-full glass-panel border-b border-border/40 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">

                {/* Mobile menu button */}
                <div className="flex md:hidden">
                    <button aria-label="Menu Principal" className="p-2 -ml-2 text-foreground/80 hover:text-foreground">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>

                {/* Logo */}
                <div className="flex-1 md:flex-none flex justify-center md:justify-start">
                    <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-primary uppercase">
                        {theme?.storeName || 'HOLY WEAR'}
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex gap-8 items-center" aria-label="Navegação Principal">
                    <Link href="/" className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-all">
                        Início
                    </Link>
                    <Link href="/produtos" className="text-sm font-medium hover:text-primary transition-colors">
                        Nova Coleção
                    </Link>
                    <Link href="/produtos?categoria=masculino" className="text-sm font-medium hover:text-primary transition-colors">
                        Masculino
                    </Link>
                    <Link href="/produtos?categoria=feminino" className="text-sm font-medium hover:text-primary transition-colors">
                        Feminino
                    </Link>
                    <Link href="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
                        Sobre Nós
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <button aria-label="Buscar" className="p-2 text-foreground/80 hover:text-primary transition-colors duration-300">
                        <Search className="w-5 h-5" />
                    </button>

                    {/* Perfil do Cliente */}
                    <Link href="/conta" aria-label="Minha Conta" className="p-2 text-foreground/80 hover:text-primary transition-colors duration-300 group relative" title="Minha Conta">
                        <User className="w-5 h-5" />
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Perfil</span>
                    </Link>

                    {/* Perfil do Admin (Destaque) */}
                    <Link href="/admin" aria-label="Painel Admin" className="p-2 text-primary hover:text-primary/80 transition-all duration-300 group relative bg-primary/10 rounded-full" title="Painel Administrativo">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-bold">Admin</span>
                    </Link>

                    <Link href="/carrinho" aria-label="Carrinho" className="p-2 text-foreground/80 hover:text-primary transition-colors duration-300 relative">
                        <ShoppingBag className="w-5 h-5" />
                        {isHydrated && totalItems > 0 && (
                            <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>

            </div>
        </header>
    );
}

