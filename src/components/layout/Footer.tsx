import Link from 'next/link';
import { prisma } from '@/lib/db';

export default async function Footer() {
    const theme = await prisma.siteTheme.findFirst();
    const storeName = theme?.storeName || 'HOLY WEAR';

    return (
        <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border/10">
            <div className="container mx-auto px-4 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <h2 className="font-serif text-2xl font-bold text-primary mb-4 uppercase">{storeName}</h2>
                        <p className="text-sm opacity-80 leading-relaxed mb-6">
                            Não é só roupa. É identidade.<br />
                            Vestindo jovens e adultos com propósito e elegância.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-4 text-primary">A Loja</h3>
                        <ul className="space-y-3 text-sm opacity-80" aria-label="Links Úteis">
                            <li><Link href="/sobre" className="hover:text-primary transition-colors">Quem Somos</Link></li>
                            <li><Link href="/nova-colecao" className="hover:text-primary transition-colors">Nova Coleção</Link></li>
                            <li><Link href="/mais-vendidos" className="hover:text-primary transition-colors">Mais Vendidos</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition-colors">Blog & Devocionais</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-4 text-primary">Ajuda</h3>
                        <ul className="space-y-3 text-sm opacity-80" aria-label="Suporte">
                            <li><Link href="/frete" className="hover:text-primary transition-colors">Políticas de Frete</Link></li>
                            <li><Link href="/trocas" className="hover:text-primary transition-colors">Trocas e Devoluções</Link></li>
                            <li><Link href="/tamanhos" className="hover:text-primary transition-colors">Guia de Tamanhos</Link></li>
                            <li><Link href="/faq" className="hover:text-primary transition-colors">Dúvidas Frequentes</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-4 text-primary">Fique Conectado</h3>
                        <p className="text-sm opacity-80 mb-4">Cadastre-se para receber versículos exclusivos e acesso a pré-vendas.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Seu melhor e-mail"
                                className="bg-background/10 border border-border/20 px-4 py-2 text-sm w-full outline-none focus:border-primary transition-colors rounded-none"
                                aria-label="E-mail para newsletter"
                            />
                            <button
                                type="button"
                                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 text-sm font-bold uppercase transition-colors"
                            >
                                Assinar
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-border/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs opacity-60">
                    <p>© {new Date().getFullYear()} Holy Wear. Todos os direitos reservados.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span>Desenvolvido com excelência e propósito.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
