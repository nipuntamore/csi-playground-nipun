"use client"
import Image from "next/image"
import Link from "next/link"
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


export default function CatchyEventCard({ event }: EventCardsProps){
    if (!event) return null;
    const isOpen = event.registrationStatus === "open";
    return(
        <div className="relative w-full max-w-[709px] rounded-xl h-[287px] overflow-hidden w-full max-w-[709px]">
            <Image
                src={event.poster2}
                alt="catchy event banner"
                width={1196}
                height={600}
                priority
                className="w-full h-full object-cover object-center rounded-xl"
            />

            <div className="absolute inset-0 flex flex-col mt-[35px] mx-[40px] ">
                <h2 className="text-3xl font-semibold">{event.title}</h2>
                <p className="text-sm font-semibold mt-5 pr-60 text-[#CCD6F6]">{event.small_desc}</p>
                <div className="flex flex-col">
                    <span className="flex items-center gap-2 font-bold mt-5"><CalendarDays size={16} />{event.date}</span>
                    <span className="flex items-center gap-2 font-bold mb-5"><Clock3 size={16} />{event.time}</span>
                </div>
                
            
            

                <Link
                    href={event.registrationLink}
                    aria-disabled={!isOpen}
                    tabIndex={isOpen ? 0 : -1}
                    className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 font-medium transition-all duration-300 shrink-0 mr-110 ${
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
    )
    
}
