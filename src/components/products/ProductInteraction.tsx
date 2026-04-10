'use client';

import { useState } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation'; // Added import

interface ProductInteractionProps {
    productId: string;
    productName: string;
    price: number;
    stock: number;
    sizes: string[];
    colors: string[];
    imageUrl?: string;
}

export default function ProductInteraction({
    productId,
    productName,
    price,
    stock,
    sizes,
    colors,
    imageUrl
}: ProductInteractionProps) {
    const router = useRouter(); // Added useRouter initialization
    const [selectedSize, setSelectedSize] = useState(sizes[0] || '');
    const [selectedColor, setSelectedColor] = useState(colors[0] || '');
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (redirect = false) => { // Modified signature
        setLoading(true);
        addItem({
            productId,
            name: productName,
            price,
            quantity,
            size: selectedSize,
            color: selectedColor,
            imageUrl,
        });

        setTimeout(() => {
            setLoading(false);
            // Optional: Redirect to cart or show toast
            if (redirect) { // Added conditional redirect
                router.push('/checkout');
            }
        }, 300); // Changed timeout duration
    };

    const isOutOfStock = stock <= 0;

    return (
        <div className="flex flex-col gap-8 w-full">
            {/* Colors Selection */}
            {colors.length > 0 && (
                <div>
                    <span className="font-bold uppercase tracking-wider text-sm block mb-4">Cor</span>
                    <div className="flex gap-4">
                        {colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-10 h-10 rounded-full border-2 transition-all p-1 ${selectedColor === color ? 'border-primary' : 'border-transparent'
                                    }`}
                            >
                                <div
                                    className="w-full h-full rounded-full shadow-inner"
                                    style={{ backgroundColor: color }}
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Sizes Selection */}
            {sizes.length > 0 && (
                <div>
                    <span className="font-bold uppercase tracking-wider text-sm block mb-4">Tamanho</span>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`border rounded-sm py-3 text-sm font-bold transition ${selectedSize === size
                                    ? 'bg-black text-white border-black'
                                    : 'border-border hover:border-black text-foreground'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <div className="flex items-center border border-border rounded-sm h-14 bg-background">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 h-full hover:bg-muted transition-colors border-r border-border"
                        disabled={isOutOfStock}
                    >
                        <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 h-full hover:bg-muted transition-colors border-l border-border"
                        disabled={isOutOfStock}
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <button
                    onClick={() => handleAddToCart(false)}
                    disabled={loading || isOutOfStock}
                    className={`flex-1 flex items-center justify-center h-14 px-8 font-bold tracking-wider uppercase gap-3 transition-all ${isOutOfStock
                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                        : 'bg-secondary text-secondary-foreground hover:bg-muted border border-border hover:scale-[1.01]'
                        }`}
                >
                    <ShoppingCart className="w-5 h-5" />
                    {loading ? 'Adicionando...' : isOutOfStock ? 'Esgotado' : 'Carrinho+'}
                </button>

                <button
                    onClick={() => handleAddToCart(true)}
                    disabled={loading || isOutOfStock}
                    className={`flex-1 flex items-center justify-center h-14 px-8 font-bold tracking-wider uppercase gap-3 transition-all ${isOutOfStock
                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.01] shadow-lg'
                        }`}
                >
                    {isOutOfStock ? 'Esgotado' : 'Comprar Agora'}
                </button>
            </div>
        </div>
    );
}
