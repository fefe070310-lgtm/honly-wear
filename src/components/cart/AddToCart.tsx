"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";

interface AddToCartProps {
    productId: string;
    productName: string;
    price: number;
    selectedSize?: string;
    selectedColor?: string;
    stock: number;
}

import { useCartStore } from "@/store/useCartStore";

export default function AddToCart({ productId, productName, price, selectedSize, selectedColor, stock }: AddToCartProps) {
    const [loading, setLoading] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = () => {
        setLoading(true);
        addItem({
            productId,
            name: productName,
            price,
            quantity: 1,
            size: selectedSize,
            color: selectedColor,
        });

        setTimeout(() => {
            setLoading(false);
        }, 500);
    };

    const isOutOfStock = stock <= 0;

    return (
        <button
            onClick={handleAddToCart}
            disabled={loading || isOutOfStock}
            className={`flex-1 flex items-center justify-center py-4 px-8 font-bold tracking-wider uppercase gap-3 transition-all ${isOutOfStock
                ? 'bg-muted text-muted-foreground cursor-not-allowed'
                : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]'
                }`}
        >
            <ShoppingCart className="w-5 h-5" />
            {loading ? 'Adicionando...' : isOutOfStock ? 'Esgotado' : 'Adicionar ao Carrinho'}
        </button>
    );
}
