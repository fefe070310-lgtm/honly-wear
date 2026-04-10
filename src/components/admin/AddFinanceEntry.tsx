"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

export default function AddFinanceEntry({ onSuccess }: { onSuccess: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        type: "OUTFLOW",
        category: "FORNECEDOR",
        date: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/admin/finance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setFormData({ description: "", amount: "", type: "OUTFLOW", category: "FORNECEDOR", date: new Date().toISOString().split('T')[0] });
                setIsOpen(false);
                onSuccess();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:scale-[1.02] transition shadow-lg"
            >
                <Plus className="w-5 h-5" /> Novo Lançamento
            </button>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-background border border-border w-full max-w-md p-8 rounded-sm shadow-2xl relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition"
                >
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-serif font-bold mb-6">Novo Lançamento</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 block">Descrição</label>
                        <input
                            required
                            type="text"
                            placeholder="Ex: Fornecedor de tecidos"
                            className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 block">Valor (R$)</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                placeholder="0,00"
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 block">Data</label>
                            <input
                                required
                                type="date"
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 block">Tipo</label>
                            <select
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition appearance-none"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="OUTFLOW">Saída (Custo)</option>
                                <option value="INFLOW">Entrada (Venda)</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 block">Categoria</label>
                            <select
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition appearance-none"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="FORNECEDOR">Fornecedor</option>
                                <option value="LOGISTICA">Logística</option>
                                <option value="MARKETING">Marketing</option>
                                <option value="OPERACIONAL">Operacional</option>
                                <option value="IMPOSTOS">Impostos</option>
                                <option value="VENDAS">Vendas</option>
                                <option value="OUTROS">Outros</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-primary-foreground py-4 font-bold uppercase tracking-widest mt-4 hover:bg-primary/90 transition shadow-lg disabled:opacity-50"
                    >
                        {loading ? "Processando..." : "Salvar Lançamento"}
                    </button>
                </form>
            </div>
        </div>
    );
}
