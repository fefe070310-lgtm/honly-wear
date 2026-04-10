"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Edit, AlertCircle, ShoppingBag } from "lucide-react";

type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl: string | null;
    isBestSeller: boolean;
    isNewArrival: boolean;
};

export default function ProductActions({ initialProducts }: { initialProducts: Product[] }) {
    const [products, setProducts] = useState(initialProducts);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Remover "${name}" permanentemente? Esta ação não pode ser desfeita.`)) return;
        setDeletingId(id);
        try {
            const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
            if (res.ok) {
                setProducts(prev => prev.filter(p => p.id !== id));
            } else {
                alert("Erro ao remover produto.");
            }
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.06]">
                    <tr>
                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30">Produto</th>
                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30">Categoria</th>
                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30">Preço</th>
                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30">Estoque</th>
                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30">Status</th>
                        <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-widest text-white/30">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                    {products.map((product) => {
                        const isLow = product.stock <= 5 && product.stock > 0;
                        const isOut = product.stock === 0;
                        return (
                            <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-white/10 shrink-0 border border-white/10">
                                            {product.imageUrl && product.imageUrl.length > 0 ? (
                                                <Image src={product.imageUrl} alt={product.name} fill className="object-cover" unoptimized={product.imageUrl.startsWith('/')} />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <ShoppingBag className="w-5 h-5 text-white/20" />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">{product.name}</p>
                                            <div className="flex gap-1 mt-1">
                                                {product.isNewArrival && <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold uppercase">Novo</span>}
                                                {product.isBestSeller && <span className="text-[9px] bg-[#D4AF37]/20 text-[#D4AF37] px-1.5 py-0.5 rounded font-bold uppercase">Top</span>}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white/40 text-xs bg-white/5 px-2 py-1 rounded">{product.category}</span>
                                </td>
                                <td className="px-6 py-4 font-bold text-white">
                                    R$ {product.price.toFixed(2).replace('.', ',')}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5">
                                        <span className={`font-bold text-sm ${isOut ? 'text-red-400' : isLow ? 'text-amber-400' : 'text-white'}`}>
                                            {product.stock}
                                        </span>
                                        <span className="text-white/30 text-xs">un</span>
                                        {isLow && <AlertCircle className="w-3.5 h-3.5 text-amber-400" />}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {isOut ? (
                                        <span className="bg-red-500/20 text-red-400 text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border border-red-500/20">Esgotado</span>
                                    ) : (
                                        <span className="bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">Ativo</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link
                                            href={`/admin/produtos/${product.id}/editar`}
                                            className="p-2 text-white/30 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition"
                                            title="Editar"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(product.id, product.name)}
                                            disabled={deletingId === product.id}
                                            className="p-2 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition disabled:opacity-50"
                                            title="Remover"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    {products.length === 0 && (
                        <tr>
                            <td colSpan={6} className="px-6 py-16 text-center text-white/30 text-sm">
                                Nenhum produto cadastrado.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
