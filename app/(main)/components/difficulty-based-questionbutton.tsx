
"use client"
import Link from "next/link"

export function Diff_based_buttons() {
    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">

            {/* Easy */}
            <Link
                href="/prepare"
                className="group flex min-h-[150px] items-center justify-center rounded-[28px] border-2 border-[#294765] bg-[#142B46] px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3da546] hover:bg-[#193451] hover:shadow-lg hover:shadow-green-500/10 sm:rounded-[36px] md:rounded-[47px]"
            >
                <div className="flex items-center justify-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 200" width="65" height="110" className="shrink-0 drop-shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <polygon points="59,28 23,106 54,106 52,167 89,93 58,93" fill="#3da546" />
                    </svg>

                    <div className="text-left">
                        <span className="block text-2xl font-bold tracking-tight text-[#EAF5EC] sm:text-3xl">
                            Easy
                        </span>
                        <span className="mt-1 block text-sm text-[#A8C5B2]">
                            Build your basics
                        </span>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#56C878] transition-all group-hover:gap-2">
                            Start Practicing <span>→</span>
                        </span>
                    </div>
                </div>
            </Link>

            {/* Medium */}
            <Link
                href="/prepare"
                className="group flex min-h-[150px] items-center justify-center rounded-[28px] border-2 border-[#294765] bg-[#142B46] px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#e59a00] hover:bg-[#193451] hover:shadow-lg hover:shadow-yellow-500/10 sm:rounded-[36px] md:rounded-[47px]"
            >
                <div className="flex items-center justify-center gap-3">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="30 20 65 95"
                        width="65"
                        height="80"
                        className="shrink-0 drop-shadow-xl transition-transform duration-300 group-hover:scale-110"
                    >
                        <rect x="34" y="76" width="14" height="32" rx="7" fill="#e59a00" />
                        <rect x="55" y="52" width="14" height="56" rx="7" fill="#e59a00" />
                        <rect x="76" y="28" width="14" height="80" rx="7" fill="#e59a00" />
                    </svg>

                    <div className="text-left">
                        <span className="block text-2xl font-bold tracking-tight text-[#FFF1D2] sm:text-3xl">
                            Medium
                        </span>
                        <span className="mt-1 block text-sm text-[#C9B991]">
                            Level up your skills
                        </span>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F0B943] transition-all group-hover:gap-2">
                            Start Practicing <span>→</span>
                        </span>
                    </div>
                </div>
            </Link>

            {/* Hard */}
            <Link
                href="/prepare"
                className="group flex min-h-[150px] items-center justify-center rounded-[28px] border-2 border-[#294765] bg-[#142B46] px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef432c] hover:bg-[#193451] hover:shadow-lg hover:shadow-red-500/10 sm:rounded-[36px] md:rounded-[47px]"
            >
                <div className="flex items-center justify-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="90" height="90" className="shrink-0 drop-shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <path d="M 41 18 C 32 32, 22 46, 22 62 C 22 80, 35 90, 52 90 C 69 90, 82 78, 82 60 C 82 48, 79 38, 74 30 C 67 36, 61 42, 57 49 C 56 36, 49 25, 41 18 Z" fill="#ef432c" />
                        <path d="M 33 58 C 33 70, 41 78, 52 78" fill="none" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>

                    <div className="text-left">
                        <span className="block text-2xl font-bold tracking-tight text-[#FFE5E1] sm:text-3xl">
                            Hard
                        </span>
                        <span className="mt-1 block text-sm text-[#D1A9A5]">
                            Take the Challenge
                        </span>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#FF7868] transition-all group-hover:gap-2">
                            Start Practicing <span>→</span>
                        </span>
                    </div>
                </div>
            </Link>

        </section>
    )
}
