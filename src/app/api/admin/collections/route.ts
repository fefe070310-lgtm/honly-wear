import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const collections = await prisma.collection.findMany({
        orderBy: { order: 'asc' },
        include: {
            products: {
                orderBy: { order: 'asc' },
                include: { product: true }
            }
        }
    });
    return NextResponse.json(collections);
}

export async function POST(req: Request) {
    const body = await req.json();
    const slug = body.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const collection = await prisma.collection.create({
        data: {
            name: body.name,
            slug: `${slug}-${Date.now()}`,
            description: body.description || null,
            showOnHomepage: body.showOnHomepage ?? true,
            order: body.order ?? 0,
            active: body.active ?? true,
        }
    });
    return NextResponse.json(collection, { status: 201 });
}
