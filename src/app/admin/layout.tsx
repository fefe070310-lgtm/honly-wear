import type { Metadata } from 'next';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const metadata: Metadata = {
    title: 'Holy Wear — Painel Administrativo',
    description: 'Painel de Gestão Holy Wear',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-[#0d0d0d] text-white font-sans">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto">
                <div className="p-8 lg:p-10 max-w-[1400px] mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
