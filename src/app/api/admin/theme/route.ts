import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET current theme (public)
export async function GET() {
    let theme = await prisma.siteTheme.findFirst();
    if (!theme) {
        // Create default
        theme = await prisma.siteTheme.create({ data: {} });
    }
    return NextResponse.json(theme);
}

// PUT update theme
export async function PUT(req: Request) {
    const body = await req.json();
    let theme = await prisma.siteTheme.findFirst();
    if (!theme) {
        theme = await prisma.siteTheme.create({ data: body });
    } else {
        theme = await prisma.siteTheme.update({ where: { id: theme.id }, data: body });
    }
    return NextResponse.json(theme);
}
