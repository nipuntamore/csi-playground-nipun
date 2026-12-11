
"use client"

import Image from "next/image"
import Link from "next/link"
import { CalendarDays, Clock3, ArrowRight } from "lucide-react";

export interface EventData {
    top: boolean;
    id: number;
    title: string;
    description: string;
    poster: string;
    date: string;
    time: string;
    registrationStatus: "open" | "closed";
    registrationLink: string;
    small_desc: string;
    poster2: string;
    status: string;
}

interface EventCardsProps {
    event: EventData;
}

export default function EventCard({ event }: EventCardsProps) {
    const isOpen = event.registrationStatus === "open";

    return (
        <div className="flex w-full flex-col items-stretch gap-5 rounded-xl border border-border bg-background p-4 text-foreground transition hover:border-[#48BAA7]/60 sm:p-5 md:flex-row md:gap-6">

            {/* Poster */}
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-lg border border-border sm:aspect-[2/1] md:aspect-auto md:min-h-[220px] md:w-[170px]">
                <Image
                    src={event.poster}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 170px"
                />
            </div>

            {/* Event Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 py-1 md:py-2">

                {/* Title, Status and Description */}
                <div className="min-w-0">
                    <div className="mb-3 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                        <h2 className="min-w-0 text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
                            {event.title}
                        </h2>

                        <span
                            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${
                                isOpen
                                    ? "bg-[#55DCC4] text-[#07172B]"
                                    : "bg-red-500/20 text-red-400"
                            }`}
                        >
                            {isOpen ? "Registrations open" : "Registration closed"}
                        </span>
                    </div>

                    <p className="text-sm leading-6 text-foreground/75 sm:text-[15px] sm:leading-7">
                        {event.description}
                    </p>
                </div>

                {/* Date, Time and Register Button */}
                <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/80">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={16} className="shrink-0 text-[#48BAA7]" />
                            <span>{event.date}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Clock3 size={16} className="shrink-0 text-[#48BAA7]" />
                            <span>{event.time}</span>
                        </div>
                    </div>

                    <Link
                        href={isOpen ? event.registrationLink : "#"}
                        aria-disabled={!isOpen}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={(e) => {
                            if (!isOpen) e.preventDefault();
                        }}
                        className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-all duration-300 sm:w-auto ${
                            isOpen
                                ? "bg-gradient-to-r from-teal-500 to-teal-700 text-white hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20"
                                : "pointer-events-none bg-slate-700 text-slate-400"
                        }`}
                    >
                        {isOpen ? "Register" : "Closed"}
                        <ArrowRight size={19} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
