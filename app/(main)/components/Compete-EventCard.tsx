
"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock3, ArrowRight } from "lucide-react";

export interface EventData_compete {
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
}

interface EventCardsProps {
    event: EventData_compete;
}

export default function CatchyEventCard({ event }: EventCardsProps) {
    if (!event) return null;

    const isOpen = event.registrationStatus === "open";

    return (
        <div className="relative h-[320px] w-full max-w-[709px] overflow-hidden rounded-xl sm:h-[287px]">

            <Image
                src={event.poster2}
                alt="catchy event banner"
                width={1196}
                height={600}
                priority
                className="h-full w-full rounded-xl object-cover object-center"
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-start p-5 sm:p-7 md:px-10 md:py-[35px]">

                <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                    {event.title}
                </h2>

                <p className="mt-3 max-w-[420px] text-sm font-semibold leading-relaxed text-[#CCD6F6] sm:mt-5">
                    {event.small_desc}
                </p>

                {/* Event details */}
                <div className="mt-4 flex flex-col gap-2 text-sm font-bold text-white sm:mt-5">
                    <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {event.date}
                    </span>

                    <span className="flex items-center gap-2">
                        <Clock3 size={16} />
                        {event.time}
                    </span>
                </div>

                {/* Registration button */}
                <Link
                    href={isOpen ? event.registrationLink : "#"}
                    aria-disabled={!isOpen}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={(e) => {
                        if (!isOpen) e.preventDefault();
                    }}
                    className={`mt-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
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
    );
}
