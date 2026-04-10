"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard, Package, DollarSign, ShoppingBag, CreditCard,
    MessageSquare, Settings, LogOut, Home, ChevronRight
} from "lucide-react";

const navSections = [
    {
        label: "Principal",
        links: [
            { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
            { href: "/admin/homepage", label: "Homepage", icon: Home },
        ]
    },
    {
        label: "Catálogo",
        links: [
            { href: "/admin/produtos", label: "Produtos & Estoque", icon: Package },
            { href: "/admin/colecoes", label: "Coleções", icon: LayoutDashboard },
        ]
    },
    {
        label: "Operações",
        links: [
            { href: "/admin/financeiro", label: "Financeiro", icon: DollarSign },
            { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
            { href: "/admin/pagamentos", label: "Pagamentos", icon: CreditCard },
        ]
    },
    {
        label: "Suporte",
        links: [
            { href: "#", label: "Chat ao Vivo", icon: MessageSquare, badge: "1" },
        ]
    }
];

export default function AdminSidebar() {
    const pathname = usePathname();

    const isActive = (href: string, exact = false) => {
        if (exact) return pathname === href;
        return pathname.startsWith(href) && href !== "/admin";
    };

    return (
        <aside className="w-[260px] shrink-0 bg-[#080808] min-h-screen sticky top-0 flex flex-col border-r border-white/[0.06] shadow-2xl">

            {/* Logo Area */}
            <div className="px-7 py-8 border-b border-white/[0.06]">
                <Link href="/admin" className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#D4AF37] rounded-sm flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
                        <span className="font-black text-black text-sm tracking-tighter">HW</span>
                    </div>
                    <div>
                        <p className="font-black text-white text-sm tracking-wider">HOLY WEAR</p>
                        <p className="text-[10px] text-white/30 tracking-[0.3em] uppercase">Admin</p>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
                {navSections.map((section) => (
                    <div key={section.label}>
                        <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.25em] px-3 mb-2">
                            {section.label}
                        </p>
                        <div className="space-y-0.5">
                            {section.links.map((link) => {
                                const active = isActive(link.href, link.exact);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative ${active
                                            ? "bg-[#D4AF37]/10 text-[#D4AF37]"
                                            : "text-white/50 hover:text-white hover:bg-white/[0.05]"
                                            }`}
                                    >
                                        {active && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#D4AF37] rounded-r-full" />
                                        )}
                                        <link.icon className={`w-4 h-4 shrink-0 ${active ? "text-[#D4AF37]" : "text-white/30 group-hover:text-white/70"}`} />
                                        <span className="flex-1">{link.label}</span>
                                        {link.badge ? (
                                            <span className="bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                                {link.badge}
                                            </span>
                                        ) : active ? (
                                            <ChevronRight className="w-3 h-3 text-[#D4AF37]/50" />
                                        ) : null}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom actions */}
            <div className="px-4 py-5 border-t border-white/[0.06] space-y-0.5">
                <Link href="/admin/tema" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/40 hover:text-white hover:bg-white/[0.05] transition-all">
                    <Settings className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                    <span>Aparência / Tema</span>
                </Link>
                <Link href="/" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all font-medium">
                    <LogOut className="w-4 h-4" />
                    <span>Sair do Painel</span>
                </Link>
            </div>
        </aside>
    );
}
