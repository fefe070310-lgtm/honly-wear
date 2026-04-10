import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// DELETE a product (with cascade)
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        await prisma.stockMovement.deleteMany({ where: { productId: params.id } });
        await prisma.product.delete({ where: { id: params.id } });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: "Erro ao deletar produto" }, { status: 500 });
    }
}
