import Image from "next/image";
import Link from "next/link";
import { Cross, Anchor, HeartPulse } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Minimalista */}
            <section className="relative h-[60vh] flex items-center justify-center bg-black text-white px-4 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 z-10" />
                <div className="relative z-20 max-w-3xl">
                    <span className="text-primary tracking-[0.3em] text-sm uppercase font-bold mb-4 block">A Marca</span>
                    <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Nossa História</h1>
                    <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed">
                        Muito mais que tecido e costura. Uma forma de expressar aquilo que é invisível aos olhos, mas real no coração.
                    </p>
                </div>
            </section>

            {/* Propósito */}
            <section className="py-24 bg-background">
                <div className="container mx-auto px-4 sm:px-8 max-w-5xl text-center">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Por que nascemos?</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                        A Holy Wear nasceu de um incômodo: por que a moda cristã não podia ser, ao mesmo tempo,
                        profundamente bíblica e esteticamente premium?
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Nós acreditamos que a mensagem mais importante do mundo merece ser comunicada com excelência.
                        Cada coleção que lançamos é um sermão silencioso, feito para abrir portas, gerar conversas e
                        lembrar a quem veste de sua verdadeira identidade.
                    </p>
                </div>
            </section>

            {/* Valores com ícones minimalistas */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4 sm:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                        <div className="flex flex-col items-center">
                            <Cross className="w-12 h-12 text-primary mb-6" strokeWidth={1.5} />
                            <h3 className="font-serif font-bold text-2xl mb-4">Cêntrica</h3>
                            <p className="text-muted-foreground">O Cristo crucificado e ressurreto é o centro de tudo o que fazemos, do design ao atendimento ao cliente.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Anchor className="w-12 h-12 text-primary mb-6" strokeWidth={1.5} />
                            <h3 className="font-serif font-bold text-2xl mb-4">Inabalável</h3>
                            <p className="text-muted-foreground">Firmados na verdade, não negociamos nossos valores em troca de tendências passageiras.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <HeartPulse className="w-12 h-12 text-primary mb-6" strokeWidth={1.5} />
                            <h3 className="font-serif font-bold text-2xl mb-4">Vida Longa</h3>
                            <p className="text-muted-foreground">Qualidade premium para roupas que duram. Não participamos do descarte rápido, fazemos moda para a vida.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Citação Final */}
            <section className="py-32 bg-background border-t border-border/50 text-center px-4">
                <div className="max-w-2xl mx-auto">
                    <h2 className="font-serif text-3xl md:text-5xl font-light italic mb-8">
                        "E tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor, e não aos homens."
                    </h2>
                    <span className="text-primary font-bold uppercase tracking-widest text-sm">— Colossenses 3:23</span>
                </div>

                <div className="mt-16">
                    <Link href="/produtos" className="inline-block border-b-2 border-primary pb-1 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                        Conhecer a Coleção
                    </Link>
                </div>
            </section>

        </div>
    );
}
