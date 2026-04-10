import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const products = [
        {
            name: "Camiseta 'Graça' Heavyweight",
            description: "Uma peça minimalista que carrega a mensagem mais poderosa. Tecido 100% algodão de alta gramatura para um caimento impecável e durabilidade extrema.",
            price: 149.90,
            stock: 50,
            category: "CAMISETAS",
            sizes: JSON.stringify(["P", "M", "G", "GG"]),
            colors: JSON.stringify(["#000000", "#FFFFFF"]),
            imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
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
            imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800",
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
            imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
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

    try {
        for (const product of products) {
            const existing = await prisma.product.findFirst({
                where: { name: product.name }
            });

            if (existing) {
                await prisma.product.update({
                    where: { id: existing.id },
                    data: product
                });
            } else {
                await prisma.product.create({
                    data: product
                });
            }
        }
        return NextResponse.json({ message: "Seeded successfully" });
    } catch (err: any) {
        return NextResponse.json({
            error: "Seed failed",
            message: err.message,
            stack: err.stack
        }, { status: 500 });
    }
}
