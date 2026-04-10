"use client";

import { useEffect, useState, createContext, useContext } from "react";

export const ThemeContext = createContext<any>(null);

export const useTheme = () => useContext(ThemeContext);

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<any>(null);

    useEffect(() => {
        fetch('/api/admin/theme')
            .then(res => res.json())
            .then(data => {
                if (data && !data.error) {
                    setTheme(data);

                    // Inject CSS variables
                    const root = document.documentElement;
                    if (data.primaryColor) root.style.setProperty('--primary', data.primaryColor);
                    if (data.primaryForeground) root.style.setProperty('--primary-foreground', data.primaryForeground);
                    if (data.backgroundColor) root.style.setProperty('--background', data.backgroundColor);
                    if (data.foregroundColor) root.style.setProperty('--foreground', data.foregroundColor);
                    if (data.secondaryColor) root.style.setProperty('--secondary', data.secondaryColor);
                    if (data.secondaryForeground) root.style.setProperty('--secondary-foreground', data.secondaryForeground);
                    if (data.mutedColor) root.style.setProperty('--muted', data.mutedColor);
                    if (data.mutedForeground) root.style.setProperty('--muted-foreground', data.mutedForeground);
                    if (data.borderColor) root.style.setProperty('--border', data.borderColor);
                }
            })
            .catch(console.error);
    }, []);

    // Also we might want to force dark/light scheme or provide transition
    return (
        <ThemeContext.Provider value={theme}>
            <div style={{ transition: 'background-color 0.3s ease, color 0.3s ease' }}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}
