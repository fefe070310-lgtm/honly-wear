import Link from "next/link";
import { Package, DollarSign, ShoppingBag, TrendingUp, ArrowUpRight, Clock, AlertTriangle, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";

export default async function AdminDashboardPage() {
    const productsCount = await prisma.product.count();
    const ordersCount = await prisma.order.count();
    const lowStockCount = await prisma.product.count({ where: { stock: { lte: 5, gt: 0 } } });
    const outOfStockCount = await prisma.product.count({ where: { stock: 0 } });

    const revenueResult = await prisma.order.aggregate({
        where: { status: { in: ['PAID', 'PREPARING', 'SHIPPED', 'DELIVERED'] } },
        _sum: { total: true }
    });
    const totalRevenue = revenueResult._sum.total || 0;

    const recentOrders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 6,
    });

    const lowStockProducts = await prisma.product.findMany({
        where: { stock: { lte: 5 } },
        orderBy: { stock: 'asc' },
        take: 4,
    });

    const now = new Date();

    return (
        <div className="space-y-8">
            {/* ── Header ─────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-1">Painel de Controle</p>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Visão Geral</h1>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-xs text-white/50">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {now.toLocaleDateString('pt-BR', { dateStyle: 'full' })}
                </div>
            </div>

            {/* ── KPI Cards ──────────────────────────── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Revenue */}
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl p-6 col-span-2 lg:col-span-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-black" />
                        </div>
                        <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                            <TrendingUp className="w-3 h-3" /> +12%
                        </span>
                    </div>
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Faturamento</p>
                    <p className="text-2xl font-bold text-white">
                        R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                </div>

                {/* Orders */}
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-blue-400" />
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/20" />
                    </div>
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Pedidos</p>
                    <p className="text-2xl font-bold text-white">{ordersCount}</p>
                </div>

                {/* Products */}
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-purple-400" />
                        </div>
                        {outOfStockCount > 0 && (
                            <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full font-bold">
                                {outOfStockCount} esgot.
                            </span>
                        )}
                    </div>
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Produtos</p>
                    <p className="text-2xl font-bold text-white">{productsCount}</p>
                </div>

                {/* Low Stock Alert */}
                <div className={`bg-white/[0.03] border rounded-xl p-6 ${lowStockCount > 0 ? 'border-amber-500/30 bg-amber-500/5' : 'border-white/10'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${lowStockCount > 0 ? 'bg-amber-500/20' : 'bg-emerald-500/20'}`}>
                            <AlertTriangle className={`w-5 h-5 ${lowStockCount > 0 ? 'text-amber-400' : 'text-emerald-400'}`} />
                        </div>
                    </div>
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Estoque Baixo</p>
                    <p className="text-2xl font-bold text-white">{lowStockCount}</p>
                </div>
            </div>

            {/* ── Main content: 2 columns ─────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                {/* Recent Orders - 3 cols */}
                <div className="lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden">
                    <div className="flex justify-between items-center px-6 py-5 border-b border-white/[0.06]">
                        <h3 className="font-bold text-white text-sm uppercase tracking-widest">Pedidos Recentes</h3>
                        <Link href="/admin/pedidos" className="flex items-center gap-1 text-[#D4AF37] text-xs font-bold hover:underline">
                            Ver todos <ExternalLink className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-white/[0.04]">
                        {recentOrders.length === 0 ? (
                            <div className="py-16 text-center text-white/30 text-sm">
                                Nenhum pedido ainda.
                            </div>
                        ) : recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-[10px] font-bold text-white/50">
                                        #{order.id.slice(-4).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{order.customerName || 'Anônimo'}</p>
                                        <p className="text-xs text-white/30">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-white">R$ {order.total.toFixed(2).replace('.', ',')}</p>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${order.status === 'PAID' ? 'bg-emerald-500/20 text-emerald-400' :
                                            order.status === 'PENDING' ? 'bg-amber-500/20 text-amber-400' :
                                                order.status === 'DELIVERED' ? 'bg-blue-500/20 text-blue-400' :
                                                    'bg-white/10 text-white/40'
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right column: Quick Actions + Low Stock */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Quick Actions */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
                        <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Ações Rápidas</h3>
                        <div className="space-y-2">
                            <Link href="/admin/produtos/novo" className="flex items-center justify-between w-full bg-[#D4AF37] hover:bg-[#c9a32e] text-black px-4 py-3 rounded-lg font-bold text-sm transition-all group">
                                <span>+ Novo Produto</span>
                                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                            <Link href="/admin/homepage" className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 text-white px-4 py-3 rounded-lg font-medium text-sm transition-all border border-white/10">
                                <span>Editar Homepage</span>
                                <ExternalLink className="w-4 h-4 text-white/40" />
                            </Link>
                            <Link href="/admin/financeiro" className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 text-white px-4 py-3 rounded-lg font-medium text-sm transition-all border border-white/10">
                                <span>Ver Financeiro</span>
                                <ExternalLink className="w-4 h-4 text-white/40" />
                            </Link>
                            <Link href="/" target="_blank" className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-4 py-3 rounded-lg font-medium text-sm transition-all border border-white/10">
                                <span>Ver Loja Online</span>
                                <ExternalLink className="w-4 h-4 text-white/40" />
                            </Link>
                        </div>
                    </div>

                    {/* Low Stock Products */}
                    {lowStockProducts.length > 0 && (
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <AlertTriangle className="w-4 h-4 text-amber-400" />
                                <h3 className="font-bold text-amber-400 text-sm uppercase tracking-widest">Estoque Crítico</h3>
                            </div>
                            <div className="space-y-3">
                                {lowStockProducts.map((p) => (
                                    <div key={p.id} className="flex items-center justify-between">
                                        <p className="text-sm text-white/70 truncate max-w-[160px]">{p.name}</p>
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock === 0 ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                                            {p.stock === 0 ? 'Esgotado' : `${p.stock} un`}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <Link href="/admin/produtos" className="block mt-4 text-center text-xs text-amber-400/70 hover:text-amber-400 font-bold transition">
                                Gerenciar Estoque →
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
