import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const slides = await prisma.heroSlide.findMany({
        orderBy: { order: 'asc' },
    });
    return NextResponse.json(slides);
}

export async function POST(req: Request) {
    const body = await req.json();
    const slide = await prisma.heroSlide.create({
        data: {
            imageUrl: body.imageUrl,
            title: body.title,
            subtitle: body.subtitle || null,
            description: body.description || null,
            ctaText: body.ctaText || "Comprar Agora",
            ctaHref: body.ctaHref || "/produtos",
            order: body.order ?? 0,
            active: body.active ?? true,
        }
    });
    return NextResponse.json(slide, { status: 201 });
}
