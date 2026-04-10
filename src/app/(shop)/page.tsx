import Image from 'next/image';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { prisma } from '@/lib/db';

export default async function Home() {
  const collections = await prisma.collection.findMany({
    where: { active: true, showOnHomepage: true },
    orderBy: { order: 'asc' },
    include: {
      products: {
        orderBy: { order: 'asc' },
        include: { product: true }
      }
    }
  });

  const theme = await prisma.siteTheme.findFirst() || {
    showInspirational: true,
    inspirationalText: "Tudo o que fizerem, façam de todo o coração, como para o Senhor, e não para os homens.",
    inspirationalRef: "COLOSSENSES 3:23",
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero Cinematic Slider */}
      <HeroSlider />

      {/* 2. Coleções Dinâmicas */}
      {collections.length > 0 ? (
        collections.map((collection) => (
          <section key={collection.id} className="py-24 bg-background border-b border-border/50 last:border-0">
            <div className="container mx-auto px-4 sm:px-8">
              <div className="flex flex-col sm:flex-row justify-between items-end mb-16">
                <div>
                  <span className="text-muted-foreground text-sm uppercase tracking-widest font-bold mb-2 block">Coleção</span>
                  <h2 className="font-serif text-4xl font-bold text-foreground">{collection.name}</h2>
                  {collection.description && <p className="text-muted-foreground mt-4 max-w-2xl">{collection.description}</p>}
                </div>
                <Link href="/produtos" className="hidden sm:inline-block border-b border-primary text-sm font-semibold tracking-wide hover:text-primary transition-colors pb-1">
                  VER TUDO
                </Link>
              </div>

              {collection.products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {collection.products.map(({ product }) => (
                    <Link key={product.id} href={`/produtos/${product.id}`} className="group cursor-pointer">
                      <div className="relative aspect-[4/5] bg-muted mb-6 overflow-hidden flex items-center justify-center text-muted-foreground">
                        {product.imageUrl ? (
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                            unoptimized={product.imageUrl.startsWith('/')}
                          />
                        ) : (
                          <span className="text-center p-4 text-sm opacity-50">{product.name}</span>
                        )}
                        <div className="absolute top-4 left-4 flex flex-col gap-1">
                          {product.isNewArrival && <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">Novo</span>}
                          {product.isBestSeller && <span className="bg-foreground text-background text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">Top Seller</span>}
                        </div>
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                      {product.verseReference && <p className="text-xs text-muted-foreground mb-1 italic">{product.verseReference}</p>}
                      <p className="text-primary font-bold">R$ {product.price.toFixed(2).replace('.', ',')}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">Nenhum produto nesta coleção.</div>
              )}

              <div className="mt-12 text-center sm:hidden">
                <Link href="/produtos" className="border-b border-primary text-sm font-semibold tracking-wide hover:text-primary transition-colors pb-1">
                  VER TUDO DA COLEÇÃO
                </Link>
              </div>
            </div>
          </section>
        ))
      ) : (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-8 text-center text-muted-foreground">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Nenhuma coleção configurada.</h2>
            <p>Vá até o painel administrativo "Coleções" para gerenciar o catálogo da Homepage.</p>
          </div>
        </section>
      )}

      {/* 3. Sessão Inspiracional Versículo */}
      {theme?.showInspirational && (
        <section className="bg-secondary text-secondary-foreground py-24 sm:py-32 flex justify-center items-center text-center px-4">
          <div className="max-w-3xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-8 block">Palavra Viva</span>
            <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl font-light italic leading-snug mb-8">
              &ldquo;{theme.inspirationalText}&rdquo;
            </blockquote>
            <cite className="text-primary font-bold tracking-widest uppercase text-sm block not-italic">
              {theme.inspirationalRef}
            </cite>
          </div>
        </section>
      )}

      {/* 4. Depoimentos */}
      <section className="py-24 bg-background border-t border-border/50">
        <div className="container mx-auto px-4 sm:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-16">O Que Dizem Nossos Clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              { text: '"Qualidade absurda. A camiseta tem um caimento perfeito e a estampa minimalista atrai olhares. Me sinto muito bem usando minha fé dessa forma."', author: 'Matheus S.' },
              { text: '"O moletom é a coisa mais confortável que já vesti. O tecido pesado dá um ar de luxo que eu nunca tinha achado em marcas cristãs antes. Indico de olhos fechados!"', author: 'Amanda G.' },
              { text: '"A entrega rápida e a embalagem perfumada já mostram o cuidado da marca. Holy Wear acertou muito nesse design clean mas com mensagem forte."', author: 'Rafael L.' },
            ].map((t, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-primary text-xl mb-4">★★★★★</div>
                <p className="italic text-muted-foreground mb-6">{t.text}</p>
                <span className="font-bold text-sm tracking-wider uppercase">— {t.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter Customizável */}
      {theme?.showNewsletter && (
        <section className="bg-primary/5 py-24 border-t border-border/50">
          <div className="container mx-auto px-4 sm:px-8 text-center max-w-2xl">
            <h2 className="font-serif text-3xl font-bold mb-4">{theme.newsletterTitle}</h2>
            <p className="text-muted-foreground mb-8 text-sm">{theme.newsletterText}</p>
            <form className="flex flex-col sm:flex-row gap-2 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="bg-background border border-border/30 px-6 py-3 text-sm w-full outline-none focus:border-primary transition-colors disabled:opacity-50"
                aria-label="E-mail"
              />
              <button
                type="button"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-sm font-bold uppercase transition-colors shrink-0"
              >
                Assinar
              </button>
            </form>
          </div>
        </section>
      )}

    </div>
  );
}
