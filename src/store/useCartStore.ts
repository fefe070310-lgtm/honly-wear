import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useState, useEffect } from 'react';

export interface CartItem {
    id: string; // use a unique id composed of productId + size + color
    productId: string;
    name: string;
    price: number;
    size?: string;
    color?: string;
    quantity: number;
    imageUrl?: string;
}

interface CartStore {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'id'>) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    get totalItems(): number;
    get totalPrice(): number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (newItem) => {
                const uniqueId = `${newItem.productId}-${newItem.size || 'default'}-${newItem.color || 'default'}`;

                set((state) => {
                    const existingItem = state.items.find((item) => item.id === uniqueId);

                    if (existingItem) {
                        return {
                            items: state.items.map((item) =>
                                item.id === uniqueId
                                    ? { ...item, quantity: item.quantity + newItem.quantity }
                                    : item
                            )
                        };
                    }

                    return {
                        items: [...state.items, { ...newItem, id: uniqueId }]
                    };
                });
            },
            removeItem: (id) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id)
                }));
            },
            updateQuantity: (id, quantity) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, quantity } : item
                    )
                }));
            },
            clearCart: () => set({ items: [] }),
            get totalItems() {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },
            get totalPrice() {
                return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
            }
        }),
        {
            name: 'holy-wear-cart',
            skipHydration: true,
        }
    )
);

// Helper hook to handle hydration in components
export const useHydratedCart = () => {
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        useCartStore.persist.rehydrate();
        setHydrated(true);
    }, []);

    return hydrated;
};

