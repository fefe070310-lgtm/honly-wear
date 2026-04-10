"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Plus, Trash2, GripVertical, ToggleLeft, ToggleRight, ExternalLink, ImagePlus, X, Save, Loader2, ChevronUp, ChevronDown } from "lucide-react";

type HeroSlide = {
    id: string;
    imageUrl: string;
    title: string;
    subtitle: string | null;
    description: string | null;
    ctaText: string | null;
    ctaHref: string | null;
    order: number;
    active: boolean;
};

export default function HomepageManagerPage() {
    const [slides, setSlides] = useState<HeroSlide[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [previewImageUrl, setPreviewImageUrl] = useState("");
    const [newSlide, setNewSlide] = useState({
        imageUrl: "",
        title: "",
        subtitle: "",
        description: "",
        ctaText: "Comprar Agora",
        ctaHref: "/produtos",
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetch("/api/admin/hero-slides")
            .then(r => r.json())
            .then(data => {
                setSlides(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleAddSlide = async () => {
        if (!newSlide.imageUrl || !newSlide.title) return;
        setSaving(true);
        try {
            const res = await fetch("/api/admin/hero-slides", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...newSlide, order: slides.length }),
            });
            const created = await res.json();
            setSlides(prev => [...prev, created]);
            setNewSlide({ imageUrl: "", title: "", subtitle: "", description: "", ctaText: "Comprar Agora", ctaHref: "/produtos" });
            setPreviewImageUrl("");
            setShowAddForm(false);
        } finally {
            setSaving(false);
        }
    };

    const handleToggleActive = async (slide: HeroSlide) => {
        const updated = { ...slide, active: !slide.active };
        setSlides(prev => prev.map(s => s.id === slide.id ? updated : s));
        await fetch(`/api/admin/hero-slides/${slide.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ active: !slide.active }),
        });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Remover este banner do slider?")) return;
        setSlides(prev => prev.filter(s => s.id !== id));
        await fetch(`/api/admin/hero-slides/${id}`, { method: "DELETE" });
    };

    const handleMove = async (index: number, dir: -1 | 1) => {
        const newSlides = [...slides];
        const target = index + dir;
        if (target < 0 || target >= newSlides.length) return;
        [newSlides[index], newSlides[target]] = [newSlides[target], newSlides[index]];
        setSlides(newSlides);
        // Update order in DB for both
        await Promise.all([
            fetch(`/api/admin/hero-slides/${newSlides[index].id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ order: index }),
            }),
            fetch(`/api/admin/hero-slides/${newSlides[target].id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ order: target }),
            }),
        ]);
    };

    return (
        <div className="space-y-8 max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-1">Gestão</p>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Homepage</h1>
                    <p className="text-white/40 text-sm mt-1">Controle os banners do slider e o layout da página principal.</p>
                </div>
                <a href="/" target="_blank" className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 text-white/60 hover:text-white px-4 py-2 rounded-lg text-sm transition-all">
                    <ExternalLink className="w-4 h-4" />
                    Ver Loja
                </a>
            </div>

            {/* ── Hero Slider Section ─────────────────── */}
            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                    <div>
                        <h2 className="text-white font-bold text-sm uppercase tracking-widest">Banners do Slider</h2>
                        <p className="text-white/30 text-xs mt-0.5">{slides.filter(s => s.active).length} de {slides.length} ativos</p>
                    </div>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a32e] text-black px-4 py-2 rounded-lg text-sm font-bold transition-all"
                    >
                        {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        {showAddForm ? "Cancelar" : "Adicionar Banner"}
                    </button>
                </div>

                {/* Add Form */}
                {showAddForm && (
                    <div className="border-b border-white/[0.06] bg-white/[0.02] p-6">
                        <h3 className="text-white/70 text-xs font-bold uppercase tracking-widest mb-5">Novo Slide</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Image Preview */}
                            <div className="md:col-span-2">
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">URL da Imagem *</label>
                                <div className="flex gap-3">
                                    <input
                                        value={newSlide.imageUrl}
                                        onChange={(e) => {
                                            setNewSlide(s => ({ ...s, imageUrl: e.target.value }));
                                            setPreviewImageUrl(e.target.value);
                                        }}
                                        placeholder="https://... ou /hero_1.png"
                                        className="flex-1 bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                    />
                                </div>
                                {previewImageUrl && (
                                    <div className="mt-3 relative h-36 rounded-lg overflow-hidden border border-white/10">
                                        <Image src={previewImageUrl} alt="Preview" fill className="object-cover" onError={() => setPreviewImageUrl("")} />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Título *</label>
                                <input
                                    value={newSlide.title}
                                    onChange={(e) => setNewSlide(s => ({ ...s, title: e.target.value }))}
                                    placeholder="Vista sua fé."
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Subtítulo</label>
                                <input
                                    value={newSlide.subtitle}
                                    onChange={(e) => setNewSlide(s => ({ ...s, subtitle: e.target.value }))}
                                    placeholder="É propósito."
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Descrição</label>
                                <input
                                    value={newSlide.description}
                                    onChange={(e) => setNewSlide(s => ({ ...s, description: e.target.value }))}
                                    placeholder="Frase de apoio do banner..."
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Texto do Botão</label>
                                <input
                                    value={newSlide.ctaText}
                                    onChange={(e) => setNewSlide(s => ({ ...s, ctaText: e.target.value }))}
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Link do Botão</label>
                                <input
                                    value={newSlide.ctaHref}
                                    onChange={(e) => setNewSlide(s => ({ ...s, ctaHref: e.target.value }))}
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition"
                                />
                            </div>
                        </div>
                        <div className="mt-5 flex justify-end">
                            <button
                                onClick={handleAddSlide}
                                disabled={saving || !newSlide.imageUrl || !newSlide.title}
                                className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a32e] disabled:opacity-50 text-black px-6 py-2.5 rounded-lg text-sm font-bold transition-all"
                            >
                                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                {saving ? "Salvando..." : "Salvar Banner"}
                            </button>
                        </div>
                    </div>
                )}

                {/* Slides List */}
                {loading ? (
                    <div className="py-16 text-center">
                        <Loader2 className="w-6 h-6 text-white/20 animate-spin mx-auto" />
                    </div>
                ) : slides.length === 0 ? (
                    <div className="py-16 text-center">
                        <ImagePlus className="w-10 h-10 text-white/10 mx-auto mb-3" />
                        <p className="text-white/30 text-sm">Nenhum banner cadastrado.</p>
                        <p className="text-white/20 text-xs mt-1">Adicione o primeiro banner clicando no botão acima.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/[0.04]">
                        {slides.map((slide, index) => (
                            <div key={slide.id} className={`flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors ${!slide.active ? 'opacity-50' : ''}`}>
                                {/* Thumb */}
                                <div className="relative w-20 h-12 rounded-lg overflow-hidden bg-white/10 shrink-0 border border-white/10">
                                    <Image src={slide.imageUrl} alt={slide.title} fill className="object-cover" />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-semibold text-sm truncate">{slide.title}</p>
                                    {slide.subtitle && <p className="text-[#D4AF37] text-xs truncate">{slide.subtitle}</p>}
                                    <p className="text-white/30 text-xs mt-0.5">{slide.ctaText} → {slide.ctaHref}</p>
                                </div>

                                {/* Order Buttons */}
                                <div className="flex flex-col gap-0.5">
                                    <button onClick={() => handleMove(index, -1)} disabled={index === 0} className="p-1 text-white/20 hover:text-white disabled:opacity-20 transition">
                                        <ChevronUp className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={() => handleMove(index, 1)} disabled={index === slides.length - 1} className="p-1 text-white/20 hover:text-white disabled:opacity-20 transition">
                                        <ChevronDown className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Toggle */}
                                <button onClick={() => handleToggleActive(slide)} className="text-white/40 hover:text-white transition">
                                    {slide.active
                                        ? <ToggleRight className="w-6 h-6 text-[#D4AF37]" />
                                        : <ToggleLeft className="w-6 h-6" />
                                    }
                                </button>

                                {/* Delete */}
                                <button onClick={() => handleDelete(slide.id)} className="p-2 text-white/20 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Info Card ───────────────────────────── */}
            <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-5 text-sm text-blue-300/70">
                <p className="font-bold text-blue-300 mb-1">💡 Como funciona o Slider</p>
                <p>Os banners são exibidos na ordem definida acima. Use os botões ↑↓ para reordenar. Desative um banner para removê-lo temporariamente sem excluir. A loja usa automaticamente os slides salvos aqui.</p>
            </div>
        </div>
    );
}
