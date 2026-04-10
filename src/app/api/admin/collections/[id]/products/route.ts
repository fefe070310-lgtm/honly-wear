import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

type Params = { params: { id: string } };

// Add product to collection
export async function POST(req: Request, { params }: Params) {
    const body = await req.json();
    try {
        const entry = await prisma.collectionProduct.create({
            data: {
                collectionId: params.id,
                productId: body.productId,
                order: body.order ?? 0,
            },
            include: { product: true }
        });
        return NextResponse.json(entry, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Produto já está nessa coleção" }, { status: 400 });
    }
}

// Remove product from collection
export async function DELETE(req: Request, { params }: Params) {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');
    if (!productId) return NextResponse.json({ error: "productId required" }, { status: 400 });
    await prisma.collectionProduct.deleteMany({
        where: { collectionId: params.id, productId }
    });
    return NextResponse.json({ success: true });
}
