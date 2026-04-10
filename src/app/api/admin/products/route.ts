import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET all products
export async function GET() {
    try {
        const products = await prisma.product.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({ error: "Erro ao buscar produtos" }, { status: 500 });
    }
}

// POST create new product
export async function POST(req: Request) {
    try {
        const body = await req.json();

        const product = await prisma.product.create({
            data: {
                name: body.name,
                description: body.description,
                price: parseFloat(body.price) || 0,
                stock: parseInt(body.stock) || 0,
                category: body.category || "CAMISETAS",
                imageUrl: body.imageUrl || null,
                images: body.images ? JSON.stringify(body.images) : null,
                sizes: body.sizes ? JSON.stringify(body.sizes) : JSON.stringify(["P", "M", "G", "GG"]),
                colors: body.colors ? JSON.stringify(body.colors) : null,
                isBestSeller: body.isBestSeller || false,
                isNewArrival: body.isNewArrival || false,
                verseReference: body.verseReference || null,
            },
        });

        // Register stock movement
        if (product.stock > 0) {
            await prisma.stockMovement.create({
                data: {
                    productId: product.id,
                    type: "IN",
                    quantity: product.stock,
                    description: "Cadastro inicial do produto",
                },
            });
        }

        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json({ error: "Erro ao cadastrar produto" }, { status: 500 });
    }
}
