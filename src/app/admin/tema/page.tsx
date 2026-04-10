"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, ExternalLink, RotateCcw } from "lucide-react";

export default function ThemeEditorPage() {
    const [theme, setTheme] = useState<any>(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch("/api/admin/theme")
            .then(res => res.json())
            .then(data => setTheme(data))
            .catch(console.error);
    }, []);

    const handleChange = (field: string, value: any) => {
        setTheme((prev: any) => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await fetch("/api/admin/theme", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(theme),
            });
            // Update current document exactly like ThemeProvider would
            const root = document.documentElement;
            if (theme.primaryColor) root.style.setProperty('--primary', theme.primaryColor);
            if (theme.primaryForeground) root.style.setProperty('--primary-foreground', theme.primaryForeground);
            if (theme.backgroundColor) root.style.setProperty('--background', theme.backgroundColor);
            if (theme.foregroundColor) root.style.setProperty('--foreground', theme.foregroundColor);

            alert("Tema salvo com sucesso! A loja foi atualizada.");
        } finally {
            setSaving(false);
        }
    };

    if (!theme) return <div className="py-20 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-[#D4AF37]" /></div>;

    return (
        <div className="space-y-8 max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-1">Configurações</p>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Aparência do Site</h1>
                    <p className="text-white/40 text-sm mt-1">Mude as cores principais da loja e veja o resultado imediatamente.</p>
                </div>
                <div className="flex gap-3">
                    <a href="/" target="_blank" className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 text-white/60 hover:text-white px-4 py-2 rounded-lg text-sm transition-all">
                        <ExternalLink className="w-4 h-4" /> Ver Loja
                    </a>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a32e] disabled:opacity-50 text-black px-6 py-2 rounded-lg text-sm font-bold transition-all"
                    >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        Salvar Tema
                    </button>
                </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden p-6 md:p-8">
                <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    Identidade da Marca
                </h2>
                <div className="mb-6">
                    <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Nome da Loja</label>
                    <input
                        type="text"
                        value={theme.storeName || ""}
                        onChange={e => handleChange("storeName", e.target.value)}
                        className="w-full sm:w-1/2 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                        placeholder="Ex: Holy Wear"
                    />
                </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden p-6 md:p-8">
                <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    Cores Globais
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Cor Principal (Ouro/Destaque)</label>
                        <div className="flex gap-3">
                            <input type="color" value={theme.primaryColor || "#D4AF37"} onChange={e => handleChange("primaryColor", e.target.value)} className="w-10 h-10 rounded border-none bg-transparent cursor-pointer" />
                            <input type="text" value={theme.primaryColor || "#D4AF37"} onChange={e => handleChange("primaryColor", e.target.value)} className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-3 uppercase text-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Fundo Principal</label>
                        <div className="flex gap-3">
                            <input type="color" value={theme.backgroundColor || "#ffffff"} onChange={e => handleChange("backgroundColor", e.target.value)} className="w-10 h-10 rounded border-none bg-transparent cursor-pointer" />
                            <input type="text" value={theme.backgroundColor || "#ffffff"} onChange={e => handleChange("backgroundColor", e.target.value)} className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-3 uppercase text-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Texto Principal</label>
                        <div className="flex gap-3">
                            <input type="color" value={theme.foregroundColor || "#121212"} onChange={e => handleChange("foregroundColor", e.target.value)} className="w-10 h-10 rounded border-none bg-transparent cursor-pointer" />
                            <input type="text" value={theme.foregroundColor || "#121212"} onChange={e => handleChange("foregroundColor", e.target.value)} className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-3 uppercase text-sm" />
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Fundo Secundário / Cards</label>
                        <div className="flex gap-3">
                            <input type="color" value={theme.secondaryColor || "#2C2C2C"} onChange={e => handleChange("secondaryColor", e.target.value)} className="w-10 h-10 rounded border-none bg-transparent cursor-pointer" />
                            <input type="text" value={theme.secondaryColor || "#2C2C2C"} onChange={e => handleChange("secondaryColor", e.target.value)} className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-3 uppercase text-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Bg Fundo Neutro</label>
                        <div className="flex gap-3">
                            <input type="color" value={theme.mutedColor || "#f3f4f6"} onChange={e => handleChange("mutedColor", e.target.value)} className="w-10 h-10 rounded border-none bg-transparent cursor-pointer" />
                            <input type="text" value={theme.mutedColor || "#f3f4f6"} onChange={e => handleChange("mutedColor", e.target.value)} className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-3 uppercase text-sm" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-white font-bold text-lg flex items-center gap-2">
                        Sessão Inspiracional
                    </h2>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <span className="text-sm text-white/60">Exibir na Loja</span>
                        <input
                            type="checkbox"
                            checked={theme.showInspirational !== false}
                            onChange={e => handleChange("showInspirational", e.target.checked)}
                            className="w-4 h-4 accent-[#D4AF37]"
                        />
                    </label>
                </div>

                <div className={`space-y-6 transition-opacity ${theme.showInspirational === false ? 'opacity-50 pointer-events-none' : ''}`}>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Frase / Versículo Principal</label>
                        <textarea
                            value={theme.inspirationalText || ""}
                            onChange={e => handleChange("inspirationalText", e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] min-h-[100px]"
                            placeholder="Tudo o que fizerem, façam de todo o coração..."
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Referência ou Autor</label>
                        <input
                            type="text"
                            value={theme.inspirationalRef || ""}
                            onChange={e => handleChange("inspirationalRef", e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                            placeholder="Ex: COLOSSENSES 3:23"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-white font-bold text-lg flex items-center gap-2">
                        Newsletter (Captura de E-mails)
                    </h2>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <span className="text-sm text-white/60">Exibir na Loja</span>
                        <input
                            type="checkbox"
                            checked={theme.showNewsletter !== false}
                            onChange={e => handleChange("showNewsletter", e.target.checked)}
                            className="w-4 h-4 accent-[#D4AF37]"
                        />
                    </label>
                </div>

                <div className={`space-y-6 transition-opacity ${theme.showNewsletter === false ? 'opacity-50 pointer-events-none' : ''}`}>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Título da Newsletter</label>
                        <input
                            type="text"
                            value={theme.newsletterTitle || ""}
                            onChange={e => handleChange("newsletterTitle", e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                            placeholder="Faça parte do movimento."
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-2">Texto de Descrição</label>
                        <textarea
                            value={theme.newsletterText || ""}
                            onChange={e => handleChange("newsletterText", e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] min-h-[80px]"
                            placeholder="Receba novidades exclusivas..."
                        />
                    </div>
                </div>
            </div>

            <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-5 text-sm text-blue-300/70">
                <p className="font-bold text-blue-300 mb-1">💡 Dica sobre cores e textos</p>
                <p>As cores que você definir aqui sobreporão o CSS padrão do site. Recomendamos manter um contraste forte entre a "Cor Principal" e o "Fundo Principal" para legibilidade.</p>
            </div>
        </div>
    );
}
