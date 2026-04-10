"use client";

import { DollarSign, ArrowUpRight, ArrowDownRight, Download, Filter, Loader2, Table as TableIcon, BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";
import FinanceTable from "@/components/admin/FinanceTable";
import AddFinanceEntry from "@/components/admin/AddFinanceEntry";

interface FinanceSummary {
    revenue: number;
    costs: number;
    profit: number;
}

export default function AdminFinancePage() {
    const [data, setData] = useState<{ entries: any[], summary: FinanceSummary }>({
        entries: [],
        summary: { revenue: 0, costs: 0, profit: 0 }
    });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'chart' | 'table'>('chart');

    const fetchFinance = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/finance');
            const data = await res.json();
            if (data.summary) {
                setData(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFinance();
    }, []);

    if (loading && data.entries.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <p className="font-serif italic text-muted-foreground tracking-widest text-sm uppercase">Carregando Finanças...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto pb-20">
            <header className="mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                <div className="flex flex-col">
                    <h1 className="text-4xl font-bold font-serif mb-2 text-foreground tracking-tight">Painel Financeiro</h1>
                    <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium">Controle total de fluxo de caixa e rentabilidade</p>
                </div>
                <div className="flex flex-wrap gap-4">
                    <button className="bg-background border border-border text-foreground px-5 py-3 font-bold tracking-widest uppercase text-[10px] flex items-center gap-2 transition hover:bg-secondary/50">
                        <Filter className="w-4 h-4" /> Filtros Avançados
                    </button>
                    <AddFinanceEntry onSuccess={fetchFinance} />
                </div>
            </header>

            {/* Resumo Financeiro */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                <div className="bg-background border border-border/50 p-8 rounded-sm shadow-sm relative overflow-hidden group hover:border-primary/30 transition-all">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                    <p className="text-muted-foreground text-[10px] font-bold mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                        <ArrowUpRight className="w-4 h-4 text-green-500" /> Faturamento Base
                    </p>
                    <h3 className="text-5xl font-bold leading-none tracking-tighter">R$ {data.summary.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                    <div className="mt-6 flex items-center gap-2">
                        <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">+12%</span>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Vs. mês anterior</p>
                    </div>
                </div>

                <div className="bg-background border border-border/50 p-8 rounded-sm shadow-sm relative overflow-hidden group hover:border-red-500/30 transition-all">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                    <p className="text-muted-foreground text-[10px] font-bold mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                        <ArrowDownRight className="w-4 h-4 text-red-500" /> Custos de Operação
                    </p>
                    <h3 className="text-5xl font-bold leading-none tracking-tighter text-red-950/80">R$ {data.summary.costs.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                    <div className="mt-6 flex items-center gap-2">
                        <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">-5%</span>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Vs. mês anterior</p>
                    </div>
                </div>

                <div className="bg-primary text-primary-foreground p-8 rounded-sm shadow-2xl relative overflow-hidden group hover:scale-[1.01] transition-all">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-yellow-600/20 z-0"></div>
                    <div className="relative z-10">
                        <p className="text-primary-foreground/80 text-[10px] font-bold mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                            <DollarSign className="w-4 h-4" /> Lucro Líquido Real
                        </p>
                        <h3 className="text-5xl font-bold leading-none tracking-tighter">R$ {data.summary.profit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                        <p className="text-[10px] text-primary-foreground/70 mt-6 font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                            <span className="block w-2 h-2 rounded-full bg-white animate-pulse"></span> Sistema Saudável
                        </p>
                    </div>
                </div>
            </div>

            {/* View Selection Tab */}
            <div className="flex gap-1 bg-secondary/20 p-1 w-fit rounded-sm mb-6">
                <button
                    onClick={() => setActiveTab('chart')}
                    className={`flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all rounded-sm ${activeTab === 'chart' ? 'bg-background text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                >
                    <BarChart3 className="w-4 h-4" /> Visão Gráfica
                </button>
                <button
                    onClick={() => setActiveTab('table')}
                    className={`flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all rounded-sm ${activeTab === 'table' ? 'bg-background text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                >
                    <TableIcon className="w-4 h-4" /> Planilha Detalhada
                </button>
            </div>

            {activeTab === 'chart' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Gráfico */}
                    <div className="lg:col-span-2 bg-background border border-border/50 rounded-sm shadow-sm p-8 flex flex-col">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="font-bold text-lg uppercase tracking-[0.2em] font-serif">Fluxo de Caixa Mensal</h3>
                            <button className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-muted-foreground hover:text-primary transition">
                                <Download className="w-3 h-3" /> Salvar Relatório
                            </button>
                        </div>
                        <div className="flex-1 min-h-[350px] flex items-end gap-3 pr-4 relative">
                            {/* Linhas guias horizontais */}
                            <div className="absolute inset-0 flex flex-col justify-between pt-10 pb-8 pointer-events-none">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="border-b border-border/20 w-full h-0 relative">
                                        <span className="absolute -left-10 -top-2 text-[8px] font-bold text-muted-foreground/50">{(6 - i) * 20}k</span>
                                    </div>
                                ))}
                            </div>

                            {/* Barras do Gráfico (Mock) */}
                            <div className="w-full h-full flex items-end justify-between px-6 z-10 pt-10">
                                {[40, 60, 45, 80, 50, 95].map((height, i) => (
                                    <div key={i} className="flex flex-col items-center gap-4 w-16 group cursor-pointer">
                                        <div className="w-full bg-secondary/30 group-hover:bg-primary/10 transition-all duration-300 h-full flex items-end relative rounded-t-sm overflow-hidden">
                                            <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black text-white text-[9px] py-1.5 px-3 rounded font-bold z-20 pointer-events-none tracking-widest">
                                                R$ {height}.420
                                            </div>
                                            <div className="w-full bg-primary/20 absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="w-full bg-primary transition-all duration-1000 ease-out rounded-t-sm relative shadow-[0_0_15px_rgba(212,175,55,0.3)]" style={{ height: `${height}%` }}>
                                                <div className="absolute top-0 left-0 right-0 h-1 bg-white/20"></div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] text-muted-foreground tracking-widest font-bold">
                                            {['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN'][i]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Últimos Lançamentos Financeiros (Sidebar) */}
                    <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-lg uppercase tracking-[0.15em] font-serif">Lançamentos</h3>
                            <button onClick={() => setActiveTab('table')} className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest">Ver Tudo</button>
                        </div>

                        <div className="space-y-6">
                            {data.entries.slice(0, 5).map((entry) => (
                                <div key={entry.id} className="flex justify-between items-center border-b border-border/20 pb-4 last:border-0 last:pb-0 hover:translate-x-1 transition-transform cursor-pointer group">
                                    <div className="flex gap-4 items-center">
                                        <div className={`p-2.5 rounded-sm ${entry.type === 'INFLOW' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {entry.type === 'INFLOW' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold group-hover:text-primary transition-colors">{entry.description}</p>
                                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{new Date(entry.date).toLocaleDateString('pt-BR')}</p>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-bold ${entry.type === 'INFLOW' ? 'text-green-600' : 'text-red-600'}`}>
                                        {entry.type === 'INFLOW' ? '+' : '-'} R$ {entry.amount.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                            ))}
                            {data.entries.length === 0 && (
                                <p className="text-sm text-muted-foreground italic text-center py-10">Use o botão acima para adicionar registros.</p>
                            )}
                        </div>

                        <div className="mt-10 p-6 bg-secondary/10 rounded-sm border border-border/30">
                            <p className="text-xs font-bold uppercase tracking-widest mb-2">Resumo Diário</p>
                            <div className="flex justify-between items-center text-xl font-bold">
                                <span>Total</span>
                                <span className={data.summary.profit >= 0 ? "text-green-600" : "text-red-600"}>
                                    R$ {data.summary.profit.toLocaleString('pt-BR')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <FinanceTable entries={data.entries} />
                </div>
            )}
        </div>
    );
}
