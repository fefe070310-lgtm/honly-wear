import { prisma } from "@/lib/db";
import Link from "next/link";
import { Plus } from "lucide-react";
import ProductTable from "@/components/admin/ProductTable";

export default async function AdminProductsPage() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="space-y-8 max-w-6xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-1">Catálogo</p>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Produtos & Estoque</h1>
                    <p className="text-white/40 text-sm mt-1">{products.length} produto{products.length !== 1 ? 's' : ''} cadastrado{products.length !== 1 ? 's' : ''}</p>
                </div>
                <Link
                    href="/admin/produtos/novo"
                    className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a32e] text-black px-5 py-3 rounded-lg font-bold text-sm transition-all hover:scale-[1.02] shadow-lg shadow-[#D4AF37]/10"
                >
                    <Plus className="w-4 h-4" />
                    Novo Produto
                </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total', value: products.length, color: 'text-white' },
                    { label: 'Ativos', value: products.filter(p => p.stock > 0).length, color: 'text-emerald-400' },
                    { label: 'Estoque Baixo', value: products.filter(p => p.stock <= 5 && p.stock > 0).length, color: 'text-amber-400' },
                    { label: 'Esgotados', value: products.filter(p => p.stock === 0).length, color: 'text-red-400' },
                ].map(stat => (
                    <div key={stat.label} className="bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4">
                        <p className="text-white/30 text-xs uppercase tracking-widest">{stat.label}</p>
                        <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                    <h2 className="text-white font-bold text-sm uppercase tracking-widest">Lista de Produtos</h2>
                    <p className="text-white/30 text-xs">Passe o mouse sobre uma linha para ver as ações</p>
                </div>
                <ProductTable initialProducts={products} />
            </div>
        </div>
    );
}
