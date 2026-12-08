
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
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-lg bg-background text-foreground hover:opacity-80 transition"
        >
            {isDark ? (
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#538d82"
                    strokeWidth="2.5"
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
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            )}
        </button>
    );
}
