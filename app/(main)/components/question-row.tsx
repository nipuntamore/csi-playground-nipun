
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function QuestionRow() {
    return (
        <div className="w-full rounded-xl border border-border bg-card px-4 py-4 text-foreground transition-all duration-200 hover:border-[#48BAA7]/60 sm:px-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                {/* Question Details */}
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <h2 className="min-w-0 text-sm font-semibold leading-relaxed text-foreground sm:text-base">
                        Question data to be inserted here as I don't have data. This is the sample written in this space.
                    </h2>

                    <span className="w-fit shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground/70">
                        Topic
                    </span>
                </div>

                {/* Difficulty and Solve */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border pt-3 sm:justify-end sm:border-0 sm:pt-0">
                    <span className="rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-500">
                        Difficulty
                    </span>

                    <Link
                        href="/Question"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#48BAA7] px-5 py-2 text-sm font-semibold text-[#0A192F] transition-all duration-200 hover:bg-[#65D6C3] hover:shadow-md hover:shadow-[#48BAA7]/20"
                    >
                        Solve
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

            </div>
        </div>
    );
}
