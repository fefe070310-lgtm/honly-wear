import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const financeEntries = await prisma.finance.findMany({
            orderBy: { date: 'desc' },
            take: 50,
        });

        // Calculate totals
        const revenue = await prisma.finance.aggregate({
            where: { type: 'INFLOW' },
            _sum: { amount: true }
        });

        const costs = await prisma.finance.aggregate({
            where: { type: 'OUTFLOW' },
            _sum: { amount: true }
        });

        return NextResponse.json({
            entries: financeEntries,
            summary: {
                revenue: revenue._sum.amount || 0,
                costs: costs._sum.amount || 0,
                profit: (revenue._sum.amount || 0) - (costs._sum.amount || 0)
            }
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Erro ao buscar dados financeiros" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { type, amount, description, category, date } = body;

        const entry = await prisma.finance.create({
            data: {
                type,
                amount: parseFloat(amount),
                description,
                category,
                date: date ? new Date(date) : new Date(),
            }
        });

        return NextResponse.json(entry);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Erro ao criar lançamento financeiro" }, { status: 500 });
    }
}
