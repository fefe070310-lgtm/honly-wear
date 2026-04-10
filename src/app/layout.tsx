import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import ThemeProvider from '@/components/ThemeProvider';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Holy Wear | Vista sua fé. Não é só roupa. É identidade.',
    description: 'Marca de roupas cristãs moderna, minimalista e estilosa. Peças exclusivas para jovens e adultos que expressam sua fé com elegância e propósito.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
            <body className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-500">
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
