import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    const body = await req.json();
    const slide = await prisma.heroSlide.update({
        where: { id: params.id },
        data: body,
    });
    return NextResponse.json(slide);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    await prisma.heroSlide.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
}
