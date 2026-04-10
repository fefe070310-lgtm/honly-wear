"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Trash2 } from "lucide-react";

interface FinanceEntry {
    id: string;
    type: string;
    amount: number;
    description: string;
    category: string | null;
    date: string;
}

interface FinanceTableProps {
    entries: FinanceEntry[];
}

export default function FinanceTable({ entries }: FinanceTableProps) {
    return (
        <div className="bg-background border border-border/50 rounded-sm shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-secondary/20 border-b border-border/50">
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Data</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Descrição</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Categoria</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Tipo</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground text-right">Valor</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                        {entries.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground italic">
                                    Nenhum lançamento encontrado.
                                </td>
                            </tr>
                        ) : (
                            entries.map((entry) => (
                                <tr key={entry.id} className="hover:bg-secondary/5 transition-colors group">
                                    <td className="px-6 py-4 text-sm whitespace-nowrap">
                                        {new Date(entry.date).toLocaleDateString('pt-BR')}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium">
                                        {entry.description}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        <span className="bg-secondary/30 px-2 py-1 rounded text-[10px] font-bold uppercase">
                                            {entry.category || 'Geral'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`flex items-center gap-1 text-xs font-bold uppercase ${entry.type === 'INFLOW' ? 'text-green-600' : 'text-red-500'}`}>
                                            {entry.type === 'INFLOW' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                            {entry.type === 'INFLOW' ? 'Entrada' : 'Saída'}
                                        </div>
                                    </td>
                                    <td className={`px-6 py-4 text-sm font-bold text-right ${entry.type === 'INFLOW' ? 'text-green-600' : 'text-red-500'}`}>
                                        {entry.type === 'INFLOW' ? '+' : '-'} R$ {entry.amount.toFixed(2).replace('.', ',')}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="p-2 hover:bg-muted rounded-full transition text-muted-foreground">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {entries.length > 0 && (
                <div className="bg-secondary/10 px-6 py-4 border-t border-border/50 text-right">
                    <p className="text-xs text-muted-foreground">Mostrando {entries.length} lançamentos recentes</p>
                </div>
            )}
        </div>
    );
}
