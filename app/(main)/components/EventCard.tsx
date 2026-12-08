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
    small_desc:string;
    poster2:string;
    status:string
}

interface EventCardsProps {
    event: EventData;
}

export default function EventCard({ event }: EventCardsProps) {
    const isOpen = event.registrationStatus === "open";

    return (
        <div className="flex flex-col md:flex-row items-stretch gap-6 rounded-xl bg-[#0A192F] p-4 border border-[#1C3555]">
            {/* Poster Box (ab yahan close ho raha hai) */}
            <div className="relative w-full md:w-[170px] aspect-[2/3] md:aspect-auto md:min-h-[235px] shrink-0 overflow-hidden rounded-lg border border-slate-500">
                <Image
                    src={event.poster}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 170px"
                />
            </div>

            {/* Right Side Content (ab ye poster div ke BAHAR hai) */}
            <div className="flex flex-1 min-w-0 flex-col justify-between gap-5 py-1 md:py-2 md:pr-2">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <h2 className="text-2xl md:text-3xl font-semibold text-white">
                            {event.title}
                        </h2>
                        <span
                            className={`rounded-full px-3 py-1 text-xs md:text-sm font-medium ${
                                isOpen
                                    ? "bg-[#55DCC4] text-[#07172B]"
                                    : "bg-red-500/20 text-red-400"
                            }`}
                        >
                            {isOpen ? "Registrations open" : "Registration closed"}
                        </span>
                    </div>

                    <p className="text-sm md:text-[15px] leading-7 text-[#CCD6F6]">
                        {event.description}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap items-center gap-6 text-sm text-white">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={16} />
                            <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock3 size={16} />
                            <span>{event.time}</span>
                        </div>
                    </div>

                    <Link
                        href={event.registrationLink}
                        aria-disabled={!isOpen}
                        tabIndex={isOpen ? 0 : -1}
                        className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 font-medium transition-all duration-300 shrink-0 ${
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