
"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
    const [isDark, setIsDark] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const darkEnabled = saved !== "light";

        setIsDark(darkEnabled);

        document.documentElement.classList.toggle(
            "light",
            !darkEnabled
        );

        setMounted(true);
    }, []);

    function toggleTheme() {
        const nextDark = !isDark;

        setIsDark(nextDark);

        document.documentElement.classList.toggle(
            "light",
            !nextDark
        );

        localStorage.setItem(
            "theme",
            nextDark ? "dark" : "light"
        );
    }

    if (!mounted) return null;

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
            }
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="
                group flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl border border-border
                bg-card text-foreground
                transition-all duration-300 ease-in-out
                hover:border-[#48BAA7]
                hover:bg-[#48BAA7]/10
                hover:shadow-[0_0_12px_rgba(72,186,167,0.12)]
                active:scale-95
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#48BAA7]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-background
            "
        >
            <span className="flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                {isDark ? (
                    <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#48BAA7"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="4.5" />
                        <line x1="12" y1="2" x2="12" y2="3.5" />
                        <line x1="12" y1="20.5" x2="12" y2="22" />
                        <line x1="4.93" y1="4.93" x2="5.99" y2="5.99" />
                        <line x1="18.01" y1="18.01" x2="19.07" y2="19.07" />
                        <line x1="2" y1="12" x2="3.5" y2="12" />
                        <line x1="20.5" y1="12" x2="22" y2="12" />
                        <line x1="4.93" y1="19.07" x2="5.99" y2="18.01" />
                        <line x1="18.01" y1="5.99" x2="19.07" y2="4.93" />
                    </svg>
                ) : (
                    <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                )}
            </span>
        </button>
    );
}
