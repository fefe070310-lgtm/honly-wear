import { prisma } from "@/lib/db";
import { Search, Filter, Eye, Truck, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";

export default async function AdminOrdersPage() {
    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: true,
        },
        take: 20 // Limiting for mock
    });

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'PENDING': return <Clock className="w-4 h-4 text-yellow-600" />;
            case 'SHIPPED': return <Truck className="w-4 h-4 text-blue-600" />;
            case 'DELIVERED': return <CheckCircle className="w-4 h-4 text-green-600" />;
            default: return <Clock className="w-4 h-4 text-gray-400" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'PENDING': return 'Aguardando Envio';
            case 'SHIPPED': return 'Em Transporte';
            case 'DELIVERED': return 'Entregue';
            default: return status;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'SHIPPED': return 'bg-blue-100 text-blue-800';
            case 'DELIVERED': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <header className="mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold font-serif mb-2">Controle de Pedidos</h1>
                    <p className="text-muted-foreground text-sm">Acompanhe todos os detalhes de envio e atualize o status dos clientes.</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar pedido ou nome..."
                            className="bg-background border border-border rounded-sm py-2 pl-10 pr-4 focus:outline-none focus:border-primary transition w-full sm:w-[250px]"
                        />
                        <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    </div>
                    <button className="bg-background border border-border hover:bg-secondary/50 text-foreground px-4 py-2 font-bold tracking-wider uppercase text-xs flex items-center gap-2 transition-all">
                        <Filter className="w-4 h-4" /> Filtros
                    </button>
                </div>
            </header>

            <div className="bg-background border border-border/50 rounded-sm shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-secondary/20 text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border/50">
                            <tr>
                                <th className="p-4">Pedido ID</th>
                                <th className="p-4">Cliente</th>
                                <th className="p-4">Data</th>
                                <th className="p-4">Total</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-secondary/10 transition-colors">
                                    <td className="p-4 font-bold font-mono text-xs">#{order.id.slice(-8).toUpperCase()}</td>
                                    <td className="p-4">
                                        <div className="font-bold">{order.user?.name || 'Cliente'}</div>
                                        <div className="text-xs text-muted-foreground">{order.user?.email || '-'}</div>
                                    </td>
                                    <td className="p-4 text-muted-foreground">
                                        {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                                    </td>
                                    <td className="p-4 font-bold text-primary">
                                        R$ {order.total.toFixed(2).replace('.', ',')}
                                    </td>
                                    <td className="p-4">
                                        <div className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full ${getStatusColor(order.status)}`}>
                                            {getStatusIcon(order.status)} {getStatusText(order.status)}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Link href={`#`} className="inline-flex p-2 text-muted-foreground hover:text-primary transition bg-secondary/30 rounded-full" title="Ver Detalhes e Atualizar Status">
                                            <Eye className="w-4 h-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-muted-foreground">Você ainda não tem pedidos processados.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
