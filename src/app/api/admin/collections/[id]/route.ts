import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

type Params = { params: { id: string } };

export async function PATCH(req: Request, { params }: Params) {
    const body = await req.json();
    const collection = await prisma.collection.update({
        where: { id: params.id },
        data: body,
    });
    return NextResponse.json(collection);
}

export async function DELETE(req: Request, { params }: Params) {
    await prisma.collectionProduct.deleteMany({ where: { collectionId: params.id } });
    await prisma.collection.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
}
