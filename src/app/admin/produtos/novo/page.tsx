"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, ImagePlus } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["CAMISETAS", "MOLETONS", "ACESSÓRIOS", "BONÉS", "CALÇAS"];
const ALL_SIZES = ["PP", "P", "M", "G", "GG", "XGG"];
const ALL_COLORS = [
    { name: "Preto", hex: "#000000" },
    { name: "Branco", hex: "#FFFFFF" },
    { name: "Off-White", hex: "#F5F0EB" },
    { name: "Cinza", hex: "#6B7280" },
    { name: "Azul Marinho", hex: "#1E3A5F" },
    { name: "Dourado", hex: "#D4A853" },
    { name: "Vinho", hex: "#722F37" },
];

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Form State
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("0");
    const [category, setCategory] = useState("CAMISETAS");
    const [imageUrl, setImageUrl] = useState("");
    const [verseReference, setVerseReference] = useState("");
    const [isBestSeller, setIsBestSeller] = useState(false);
    const [isNewArrival, setIsNewArrival] = useState(true);
    const [selectedSizes, setSelectedSizes] = useState<string[]>(["P", "M", "G", "GG"]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);

    const toggleSize = (size: string) => {
        setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
    };

    const toggleColor = (hex: string) => {
        setSelectedColors(prev => prev.includes(hex) ? prev.filter(c => c !== hex) : [...prev, hex]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/admin/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    description,
                    price,
                    stock,
                    category,
                    imageUrl: imageUrl || null,
                    verseReference: verseReference || null,
                    isBestSeller,
                    isNewArrival,
                    sizes: selectedSizes,
                    colors: selectedColors,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Erro ao cadastrar");
            }

            router.push("/admin/produtos");
            router.refresh();
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Erro desconhecido");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <header className="mb-10">
                <Link href="/admin/produtos" className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-2 mb-4">
                    <ArrowLeft className="w-4 h-4" /> Voltar para Produtos
                </Link>
                <h1 className="text-3xl font-bold font-serif">Cadastrar Novo Produto</h1>
                <p className="text-muted-foreground text-sm mt-2">Preencha os dados abaixo para adicionar uma nova peça ao catálogo.</p>
            </header>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-sm mb-6 text-sm font-bold">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Dados Principais */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <h2 className="font-bold text-lg uppercase tracking-wider mb-6 pb-4 border-b border-border/50">Informações Principais</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Nome do Produto *</label>
                            <input
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder='Ex: Camiseta "Graça" Heavyweight'
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition text-lg"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Descrição *</label>
                            <textarea
                                required
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                placeholder="Descreva os detalhes do tecido, caimento, inspiração..."
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition resize-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Preço (R$) *</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                min="0"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="149.90"
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Estoque Inicial</label>
                            <input
                                type="number"
                                min="0"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                placeholder="50"
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Categoria</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition appearance-none"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">Versículo de Inspiração</label>
                            <input
                                value={verseReference}
                                onChange={(e) => setVerseReference(e.target.value)}
                                placeholder="Ex: Efésios 2:8"
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                            />
                        </div>
                    </div>
                </div>

                {/* Imagem */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <h2 className="font-bold text-lg uppercase tracking-wider mb-6 pb-4 border-b border-border/50">Imagem do Produto</h2>
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="w-40 h-52 bg-secondary/30 border-2 border-dashed border-border rounded-sm flex flex-col items-center justify-center text-muted-foreground shrink-0">
                            {imageUrl ? (
                                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover rounded-sm" />
                            ) : (
                                <>
                                    <ImagePlus className="w-8 h-8 mb-2 opacity-50" />
                                    <span className="text-xs">Preview</span>
                                </>
                            )}
                        </div>
                        <div className="flex-1 w-full">
                            <label className="block text-sm font-bold uppercase tracking-wider mb-2">URL da Imagem</label>
                            <input
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://... ou /product-graca.png"
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition"
                            />
                            <p className="text-xs text-muted-foreground mt-2">Cole a URL de uma imagem externa ou use o caminho de uma imagem salva na pasta /public.</p>
                        </div>
                    </div>
                </div>

                {/* Tamanhos e Cores */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <h2 className="font-bold text-lg uppercase tracking-wider mb-6 pb-4 border-b border-border/50">Variações</h2>

                    <div className="mb-8">
                        <label className="block text-sm font-bold uppercase tracking-wider mb-4">Tamanhos Disponíveis</label>
                        <div className="flex flex-wrap gap-3">
                            {ALL_SIZES.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => toggleSize(size)}
                                    className={`w-14 h-14 border-2 font-bold text-sm transition-all ${selectedSizes.includes(size)
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border text-muted-foreground hover:border-primary/50'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wider mb-4">Cores Disponíveis</label>
                        <div className="flex flex-wrap gap-4">
                            {ALL_COLORS.map((color) => (
                                <button
                                    key={color.hex}
                                    type="button"
                                    onClick={() => toggleColor(color.hex)}
                                    className={`flex flex-col items-center gap-2 p-3 rounded-sm border-2 transition-all ${selectedColors.includes(color.hex)
                                            ? 'border-primary shadow-md'
                                            : 'border-transparent hover:border-border'
                                        }`}
                                >
                                    <div
                                        className="w-10 h-10 rounded-full border-2 border-border/50 shadow-inner"
                                        style={{ backgroundColor: color.hex }}
                                    ></div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider">{color.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Meta */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <h2 className="font-bold text-lg uppercase tracking-wider mb-6 pb-4 border-b border-border/50">Destaque</h2>
                    <div className="flex flex-wrap gap-8">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isNewArrival}
                                onChange={(e) => setIsNewArrival(e.target.checked)}
                                className="w-5 h-5 accent-primary"
                            />
                            <span className="font-bold">Lançamento (Badge &quot;Novo&quot;)</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isBestSeller}
                                onChange={(e) => setIsBestSeller(e.target.checked)}
                                className="w-5 h-5 accent-primary"
                            />
                            <span className="font-bold">Mais Vendido (Badge &quot;Best Seller&quot;)</span>
                        </label>
                    </div>
                </div>

                {/* Submit */}
                <div className="flex justify-end gap-4">
                    <Link href="/admin/produtos" className="px-8 py-4 border border-border font-bold uppercase tracking-wider text-sm hover:bg-secondary/50 transition">
                        Cancelar
                    </Link>
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider text-sm flex items-center gap-2 transition-all hover:bg-primary/90 disabled:opacity-50 shadow-lg"
                    >
                        <Save className="w-5 h-5" />
                        {loading ? "Salvando..." : "Salvar Produto"}
                    </button>
                </div>
            </form>
        </div>
    );
}
