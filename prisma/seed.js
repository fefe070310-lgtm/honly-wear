const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const path = require("path");

const dbPath = path.join(process.cwd(), "dev.db");
const adapter = new PrismaBetterSqlite3({ url: dbPath });
const prisma = new PrismaClient({ adapter });

async function main() {
    const products = [
        {
            name: "Camiseta 'Graça' Heavyweight",
            description: "Uma peça minimalista que carrega a mensagem mais poderosa. Tecido 100% algodão de alta gramatura para um caimento impecável e durabilidade extrema.",
            price: 149.90,
            stock: 50,
            category: "CAMISETAS",
            sizes: JSON.stringify(["P", "M", "G", "GG"]),
            colors: JSON.stringify(["#000000", "#FFFFFF"]),
            imageUrl: "/product-graca.png",
            isBestSeller: true,
            isNewArrival: false,
            verseReference: "Efésios 2:8",
        },
        {
            name: "Camiseta 'Luz do Mundo' Off-White",
            description: "Inspirada no chamado para brilhar em meio às trevas. Cor off-white sofisticada com bordado sutil em dourado.",
            price: 159.90,
            stock: 30,
            category: "CAMISETAS",
            sizes: JSON.stringify(["P", "M", "G"]),
            colors: JSON.stringify(["#F5F5F0"]),
            imageUrl: "/product-luz.png",
            isBestSeller: true,
            isNewArrival: true,
            verseReference: "Mateus 5:14",
        },
        {
            name: "Moletom 'Propósito' Essential",
            description: "Conforto absoluto para os seus dias. Design oversized, interior flanelado e a palavra 'Propósito' em relevo tonal.",
            price: 289.90,
            stock: 20,
            category: "MOLETONS",
            sizes: JSON.stringify(["M", "G", "GG"]),
            colors: JSON.stringify(["#1A1A1A", "#8B8B8B"]),
            imageUrl: "/product-proposito.png",
            isBestSeller: false,
            isNewArrival: true,
            verseReference: "Romanos 8:28",
        },
        {
            name: "Boné Minimalista 'Fé'",
            description: "Boné estilo dad hat com ajuste traseiro e o símbolo da fé bordado em alta definição. O toque final para o seu estilo cristão.",
            price: 119.90,
            stock: 100,
            category: "ACESSÓRIOS",
            sizes: JSON.stringify(["Único"]),
            colors: JSON.stringify(["#D4AF37", "#000000"]),
            imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800",
            isBestSeller: true,
            isNewArrival: false,
            verseReference: "Hebreus 11:1",
        },
    ];

    console.log("Seeding products...");
    for (const product of products) {
        try {
            await prisma.product.create({
                data: product
            });
            console.log(`  ✓ Criado: ${product.name}`);
        } catch (e) {
            console.log(`  ⚠ Erro: ${product.name}`, e.message);
        }
    }
    console.log("Products seeded!");

    // Seed Hero Slides
    const heroSlides = [
        {
            imageUrl: "/hero_1.png",
            title: "Vista sua fé. Não é só roupa.",
            subtitle: "É propósito.",
            description: "Design minimalista, conforto excepcional e uma mensagem eterna. Junte-se ao movimento que expressa a verdade com elegância.",
            ctaText: "Comprar Agora",
            ctaHref: "/produtos",
            order: 0,
            active: true,
        },
        {
            imageUrl: "/hero_1.png",
            title: "Qualidade Premium.",
            subtitle: "Conforto Real.",
            description: "Nossas peças são feitas com os melhores tecidos para garantir durabilidade e um caimento perfeito.",
            ctaText: "Ver Coleção",
            ctaHref: "/produtos",
            order: 1,
            active: true,
        },
    ];

    console.log("Seeding hero slides...");
    for (const slide of heroSlides) {
        try {
            await prisma.heroSlide.create({ data: slide });
            console.log(`  ✓ Slide: ${slide.title}`);
        } catch (e) {
            console.log(`  ⚠ Slide já existe: ${slide.title}`);
        }
    }
    console.log("Slides seeded!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
