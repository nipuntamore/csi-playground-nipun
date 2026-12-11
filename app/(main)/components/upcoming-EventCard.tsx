
"use client";

import Image from "next/image";
import Link from "next/link";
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

export default function Upcoming_EventCard({ event }: EventCardsProps) {
    const isOpen = event.registrationStatus === "open";

    return (
        <div className="
            relative flex h-[320px] w-full max-w-[485px]
            flex-col items-stretch gap-4
            overflow-hidden rounded-xl
            border border-[#48BAA7] bg-[#172741]
            p-4 sm:h-[287px] sm:flex-row sm:gap-5 sm:p-5
        ">

            {/* Poster */}
            <div className="
                relative aspect-[16/9] w-full shrink-0
                overflow-hidden rounded-lg
                sm:aspect-auto sm:w-[140px]
                md:w-[150px] lg:w-[160px]
            ">
                <Image
                    src={event.poster}
                    alt={event.title}
                    fill
                    className="rounded-lg object-cover"
                    sizes="(max-width: 640px) 100vw, 160px"
                />
            </div>

            {/* Content */}
            <div className="
                flex min-w-0 flex-1 flex-col
                items-start justify-between
                py-1 sm:py-2
            ">

                <div>
                    <h2 className="
                        text-2xl font-semibold leading-snug
                        text-white sm:text-2xl
                    ">
                        {event.title}
                    </h2>

                    <p className="
                        mt-3 text-sm font-semibold
                        leading-relaxed text-[#CCD6F6]
                        sm:mt-4
                    ">
                        {event.description}
                    </p>
                </div>

                {/* Event Details */}
                <div className="
                    mt-3 flex flex-col gap-2
                    text-sm font-bold text-white
                ">
                </div>

            </div>
        </div>
    );
}
