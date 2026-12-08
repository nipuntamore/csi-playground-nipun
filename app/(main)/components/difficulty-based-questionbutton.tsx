"use client"
import Link from "next/link"

export function Diff_based_buttons(){
    return(
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            <Link href="/prepare" className="rounded-[28px] px-4 py-5 sm:rounded-[36px] md:rounded-[47px] hover:scale-105 hover:shadow-lg hover:shadow-green-500/20" style={{ background: "var(--easy-gradient)" }}>
                    <div className="flex items-center justify-center gap-4 sm:gap-6">
                        <div className="shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 200" width="72" height="120" className="drop-shadow-2xl">
                                <defs>
                                    <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#2c6b3f" />
                                    <stop offset="50%" stopColor="#194e31" />
                                    <stop offset="100%" stopColor="#103629" />
                                    </linearGradient>
                                </defs>
                                <polygon points="59,28 23,106 54,106 52,167 89,93 58,93" fill="#3da546" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <span className="block text-3xl tracking-tight font-bold text-[color:var(--difficulty-text)]">Easy</span>
                            <span className="block text-m text-[color:var(--difficulty-text)]">Build your basics</span>  
                        </div>
                    </div>
                </Link>


                <Link href="/prepare" className="rounded-[28px] px-4 py-5 sm:rounded-[36px] md:rounded-[47px] hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20" style={{ background: "var(--medium-gradient)" }}>
                    <div className="flex items-center justify-center gap-2 px-2">
                        <div className="shrink-0 flex justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="100" className="mb-3 drop-shadow-2xl">
                                <rect x="34" y="76" width="14" height="32" rx="7" fill="#e59a00" />
                                <rect x="55" y="52" width="14" height="56" rx="7" fill="#e59a00" />
                                <rect x="76" y="28" width="14" height="80" rx="7" fill="#e59a00" />
                            </svg>
                        </div>
                        <div className="text-left pr-10">
                            <span className="block text-3xl tracking-tight font-bold text-[color:var(--difficulty-text)]">Medium</span>
                            <span className="block text-m text-[color:var(--difficulty-text)]">Level up your skills</span>
                        </div>
                    </div>
                </Link>


                <Link href="/prepare" className=" rounded-[47px] py-5 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20" style={{ background: "var(--hard-gradient)" }}>
                    <div className="flex items-center gap-2 justify-center">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" className="drop-shadow-2xl">
                                <path d="M 41 18 C 32 32, 22 46, 22 62 C 22 80, 35 90, 52 90 C 69 90, 82 78, 82 60 C 82 48, 79 38, 74 30 C 67 36, 61 42, 57 49 C 56 36, 49 25, 41 18 Z" fill="#ef432c" />
                                <path d="M 33 58 C 33 70, 41 78, 52 78" fill="none" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <div className="text-left pr-5">
                            <span className="block text-3xl font-bold text-[color:var(--difficulty-text)] tracking-tight">Hard</span>
                            <span className="block text-m text-[color:var(--difficulty-text)]">Take the Challenge</span>
                        </div>
                    </div>
                </Link>
        </section>
    )
} 
