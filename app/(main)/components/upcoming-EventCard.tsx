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

export default function Upcoming_EventCard({ event }: EventCardsProps) {
    const isOpen = event.registrationStatus === "open" ;

    return (
        <div className="flex flex-col md:flex-row items-stretch gap-6 rounded-xl relative w-full max-w-[485px] h-[287px] rounded-xl bg-[#172741] p-4 border border-[#48BAA7]">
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
                        <h2 className="text-[20px] md:text-[24px] font-semibold text-white">
                            {event.title}
                        </h2>
                    </div>

                    <p className="text-sm md:text-[15px]  text-[#CCD6F6]">
                        {event.description}
                    </p>
                </div>

            </div>
        </div>
    );
}