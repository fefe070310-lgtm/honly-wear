"use client";

import { useState } from "react";
import { CreditCard, QrCode, ClipboardCheck, Save, Banknote, ShieldCheck } from "lucide-react";

export default function AdminPaymentsPage() {
    const [pixKey, setPixKey] = useState("holywear@pix.com.br");
    const [bankName, setBankName] = useState("Banco do Brasil");
    const [accountHolder, setAccountHolder] = useState("HOLY WEAR LTDA");
    const [accountNumber, setAccountNumber] = useState("12345-6");
    const [agency, setAgency] = useState("0001");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulação de salvamento
        setTimeout(() => {
            setLoading(false);
            setMessage("Dados bancários atualizados com sucesso!");
            setTimeout(() => setMessage(""), 3000);
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <header className="mb-10">
                <h1 className="text-3xl font-bold font-serif">Configurações de Pagamento</h1>
                <p className="text-muted-foreground text-sm mt-2">Configure os dados bancários e chaves PIX que serão exibidos para os seus clientes no checkout.</p>
            </header>

            {message && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-sm mb-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                    <ClipboardCheck className="w-5 h-5" />
                    <span className="font-bold text-sm">{message}</span>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* PIX Settings */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <QrCode className="w-6 h-6 text-primary" />
                        <h2 className="font-bold text-lg uppercase tracking-wider">Recebimento via PIX</h2>
                    </div>

                    <form onSubmit={handleSave} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Chave PIX Principal</label>
                            <input
                                value={pixKey}
                                onChange={(e) => setPixKey(e.target.value)}
                                className="w-full p-4 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition font-mono"
                                placeholder="E-mail, CPF ou Aleatória"
                            />
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                            * Note: Seus clientes verão esta chave ao finalizar a compra com a opção PIX. O site aplicará automaticamente o desconto configurado de 5%.
                        </p>
                    </form>
                </div>

                {/* Bank Account Settings */}
                <div className="bg-background border border-border/50 rounded-sm shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <Banknote className="w-6 h-6 text-primary" />
                        <h2 className="font-bold text-lg uppercase tracking-wider">Transferência / DOC</h2>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Banco</label>
                            <input
                                value={bankName}
                                onChange={(e) => setBankName(e.target.value)}
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Titular da Conta</label>
                            <input
                                value={accountHolder}
                                onChange={(e) => setAccountHolder(e.target.value)}
                                className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition text-sm"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Agência</label>
                                <input
                                    value={agency}
                                    onChange={(e) => setAgency(e.target.value)}
                                    className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Conta Corrente</label>
                                <input
                                    value={accountNumber}
                                    onChange={(e) => setAccountNumber(e.target.value)}
                                    className="w-full p-3 bg-secondary/20 border border-border rounded-sm focus:outline-none focus:border-primary transition text-sm"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between p-6 bg-primary/5 border border-primary/20 rounded-sm">
                <div className="flex items-center gap-4 text-primary">
                    <ShieldCheck className="w-8 h-8" />
                    <div>
                        <p className="font-bold text-sm uppercase tracking-wider">Segurança de Dados</p>
                        <p className="text-[10px] opacity-70">Essas informações são protegidas e usadas apenas para exibição no checkout seguro.</p>
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="bg-primary text-primary-foreground px-10 py-4 font-bold uppercase tracking-widest text-sm flex items-center gap-2 transition-all hover:bg-primary/90 shadow-lg disabled:opacity-50"
                >
                    <Save className="w-5 h-5" />
                    {loading ? "Salvando..." : "Salvar Configurações"}
                </button>
            </div>
        </div>
    );
}
