"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Settings, ExternalLink, RefreshCw, X, Loader2 } from "lucide-react";

export default function CollectionsPage() {
    const [collections, setCollections] = useState<any[]>([]);
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newCollectionName, setNewCollectionName] = useState("");
    const [saving, setSaving] = useState(false);
    const [selectedCollection, setSelectedCollection] = useState<any | null>(null);

    const loadData = async () => {
        setLoading(true);
        const [colRes, prodRes] = await Promise.all([
            fetch("/api/admin/collections"),
            fetch("/api/admin/products")
        ]);
        const colData = await colRes.json();
        const prodData = await prodRes.json();
        setCollections(Array.isArray(colData) ? colData : []);
        setAllProducts(Array.isArray(prodData) ? prodData : []);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCreateCollection = async () => {
        if (!newCollectionName) return;
        setSaving(true);
        const res = await fetch("/api/admin/collections", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: newCollectionName })
        });
        const created = await res.json();
        setCollections([...collections, { ...created, products: [] }]);
        setNewCollectionName("");
        setShowForm(false);
        setSaving(false);
    };

    const handleDeleteCollection = async (id: string, name: string) => {
        if (!confirm(`Remover coleção ${name}? Isto NÃO deletará os produtos.`)) return;
        await fetch(`/api/admin/collections/${id}`, { method: "DELETE" });
        setCollections(prev => prev.filter(c => c.id !== id));
        if (selectedCollection?.id === id) setSelectedCollection(null);
    };

    const handleAddProduct = async (colId: string, productId: string) => {
        await fetch(`/api/admin/collections/${colId}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId })
        });
        loadData();
    };

    const handleRemoveProduct = async (colId: string, productId: string) => {
        await fetch(`/api/admin/collections/${colId}/products?productId=${productId}`, {
            method: "DELETE"
        });
        loadData();
    };

    return (
        <div className="space-y-8 max-w-6xl">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-1">Catálogo</p>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Coleções</h1>
                    <p className="text-white/40 text-sm mt-1">Crie grupos de produtos para mostrar na Homepage.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={loadData}
                        className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg transition"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a32e] text-black px-6 py-2 rounded-lg text-sm font-bold transition-all"
                    >
                        {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        {showForm ? "Cancelar" : "Nova Coleção"}
                    </button>
                </div>
            </div>

            {showForm && (
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Nome da Coleção</label>
                        <input
                            type="text"
                            value={newCollectionName}
                            onChange={e => setNewCollectionName(e.target.value)}
                            placeholder="Ex: Lançamentos de Outono"
                            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50"
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={handleCreateCollection}
                            disabled={saving || !newCollectionName}
                            className="bg-[#D4AF37] hover:bg-[#c9a32e] disabled:opacity-50 text-black px-6 py-2.5 rounded-lg text-sm font-bold transition flex items-center gap-2"
                        >
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                            Criar
                        </button>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Lista de Coleções */}
                <div className="lg:col-span-1 border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]">
                    <div className="px-5 py-4 border-b border-white/[0.05] flex items-center justify-between">
                        <h2 className="text-white font-bold text-sm uppercase tracking-widest">Suas Coleções</h2>
                    </div>
                    {collections.length === 0 ? (
                        <div className="p-8 text-center text-white/30 text-sm">Use o botão acima para criar a primeira coleção.</div>
                    ) : (
                        <div className="divide-y divide-white/[0.04]">
                            {collections.map((col) => {
                                const isSelected = selectedCollection?.id === col.id;
                                return (
                                    <div
                                        key={col.id}
                                        className={`flex items-center justify-between px-5 py-4 cursor-pointer transition ${isSelected ? 'bg-white/10 border-l-4 border-[#D4AF37]' : 'hover:bg-white/[0.04] border-l-4 border-transparent'}`}
                                        onClick={() => setSelectedCollection(col)}
                                    >
                                        <div>
                                            <p className="font-bold text-white text-sm">{col.name}</p>
                                            <p className="text-xs text-white/40 mt-0.5">{col.products?.length || 0} produtos</p>
                                        </div>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDeleteCollection(col.id, col.name); }}
                                            className="p-2 text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded transition"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Produtos na Colação Selecionada */}
                <div className="lg:col-span-2 border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] flex flex-col min-h-[500px]">
                    {selectedCollection ? (
                        <>
                            <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
                                <div>
                                    <h2 className="text-[#D4AF37] font-bold text-sm uppercase tracking-widest">Gerenciar: {selectedCollection.name}</h2>
                                    <p className="text-white/40 text-xs mt-1">Produtos ativos aqui aparecerão na Homepage (se a coleção estiver ativa).</p>
                                </div>
                            </div>

                            <div className="p-6 overflow-y-auto flex-1 h-[400px]">
                                {selectedCollection.products?.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center">
                                        <p className="text-white/30 text-sm mb-2">Coleção vazia.</p>
                                        <p className="text-white/20 text-xs max-w-sm">Adicione produtos selecionando-os na lista abaixo.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {selectedCollection.products?.map((rel: any) => {
                                            const p = rel.product;
                                            return (
                                                <div key={p.id} className="relative group rounded-lg overflow-hidden border border-white/10 bg-white/5 aspect-[4/5]">
                                                    {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition" />}
                                                    <div className="absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black via-black/50 to-transparent">
                                                        <p className="text-xs font-bold text-white line-clamp-2">{p.name}</p>
                                                        <p className="text-[10px] font-medium text-[#D4AF37] mt-1">R$ {p.price}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => handleRemoveProduct(selectedCollection.id, p.id)}
                                                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/80 text-white flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition shadow-lg"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>

                            <div className="px-6 py-4 border-t border-white/[0.05] bg-black/20">
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-3">Estoque Disponível (Clique para adicionar)</label>
                                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                                    {allProducts.map(p => {
                                        // Skip if already in this collection
                                        if (selectedCollection.products?.some((rel: any) => rel.productId === p.id)) return null;

                                        return (
                                            <button
                                                key={p.id}
                                                onClick={() => handleAddProduct(selectedCollection.id, p.id)}
                                                className="shrink-0 flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 px-3 py-2 rounded-lg transition group min-w-[200px]"
                                            >
                                                <div className="w-8 h-8 rounded bg-white/10 overflow-hidden shrink-0">
                                                    {p.imageUrl && <img src={p.imageUrl} className="w-full h-full object-cover" />}
                                                </div>
                                                <div className="text-left flex-1 min-w-0">
                                                    <p className="text-xs font-bold text-white truncate group-hover:text-[#D4AF37] transition">{p.name}</p>
                                                    <p className="text-[10px] text-white/40">{p.stock} em estoque</p>
                                                </div>
                                                <Plus className="w-4 h-4 text-white/20 group-hover:text-[#D4AF37]" />
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                            <Settings className="w-12 h-12 text-white/5 mb-4" />
                            <p className="font-bold text-white text-lg">Selecione uma coleção</p>
                            <p className="text-white/30 text-sm mt-2 max-w-sm">
                                Escolha uma coleção no painel esquerdo para gerenciar as roupas que aparecerão dentro dela.
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <Styles />
        </div>
    );
}

// Add these custom raw CSS classes specifically for scrollbars if not globally present
const customStyles = `
.custom-scrollbar::-webkit-scrollbar { height: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212,175,55,0.5); }
`;

function Styles() {
    return <style dangerouslySetInnerHTML={{ __html: customStyles }} />;
}
