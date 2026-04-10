'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Slide = {
    id: string;
    imageUrl: string;
    title: string;
    subtitle: string | null;
    description: string | null;
    ctaText: string | null;
    ctaHref: string | null;
    order: number;
    active: boolean;
};

const FALLBACK_SLIDES = [
    {
        id: '1',
        imageUrl: '/hero_1.png',
        title: 'Vista sua fé. Não é só roupa.',
        subtitle: 'É propósito.',
        description: 'Design minimalista, conforto excepcional e uma mensagem eterna.',
        ctaText: 'Comprar Agora',
        ctaHref: '/produtos',
        order: 0,
        active: true,
    },
];

export default function HeroSlider() {
    const [slides, setSlides] = useState<Slide[]>(FALLBACK_SLIDES);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        fetch('/api/admin/hero-slides')
            .then(r => r.json())
            .then((data: Slide[]) => {
                const active = data.filter(s => s.active);
                if (active.length > 0) setSlides(active);
            })
            .catch(() => { });
    }, []);

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const prev = () => setCurrent(p => (p - 1 + slides.length) % slides.length);
    const next = () => setCurrent(p => (p + 1) % slides.length);

    return (
        <section className="relative h-[82vh] sm:h-[90vh] w-full overflow-hidden bg-black text-white">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    {/* Background */}
                    <div className="absolute inset-0">
                        <Image
                            src={slide.imageUrl}
                            alt={slide.title}
                            fill
                            priority={index === 0}
                            className="object-cover object-top"
                            style={{ transform: index === current ? 'scale(1.04)' : 'scale(1)', transition: 'transform 8s ease-out' }}
                        />
                        {/* Multi-stop gradient for elegant text readability */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                    </div>

                    {/* Content */}
                    <div className="relative z-20 h-full flex items-center">
                        <div className="container mx-auto px-8 sm:px-12 lg:px-16 max-w-5xl">
                            <div className={`transition-all duration-1000 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-px bg-[#D4AF37]" />
                                    <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.4em]">Holy Wear</span>
                                </div>
                                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-[1.1] text-white">
                                    {slide.title}
                                </h1>
                                {slide.subtitle && (
                                    <p className="text-[#D4AF37] font-serif text-3xl md:text-4xl font-light italic mb-6">
                                        {slide.subtitle}
                                    </p>
                                )}
                                {slide.description && (
                                    <p className="text-white/60 text-base md:text-lg max-w-lg mb-10 leading-relaxed">
                                        {slide.description}
                                    </p>
                                )}
                                <div className="flex gap-4">
                                    <Link
                                        href={slide.ctaHref || '/produtos'}
                                        className="bg-[#D4AF37] hover:bg-[#c9a32e] text-black px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-[#D4AF37]/20"
                                    >
                                        {slide.ctaText || 'Comprar Agora'}
                                    </Link>
                                    <Link
                                        href="/produtos"
                                        className="border border-white/30 hover:border-white text-white px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:bg-white/5"
                                    >
                                        Ver Coleção
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows */}
            {slides.length > 1 && (
                <>
                    <button
                        onClick={prev}
                        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                </>
            )}

            {/* Dot Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 items-center">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`rounded-full transition-all duration-300 ${index === current
                            ? 'bg-[#D4AF37] w-8 h-2'
                            : 'bg-white/30 w-2 h-2 hover:bg-white/50'
                            }`}
                    />
                ))}
            </div>

            {/* Slide counter */}
            <div className="absolute bottom-8 right-8 z-30 text-white/30 text-xs font-bold tracking-widest">
                {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>
        </section>
    );
}
