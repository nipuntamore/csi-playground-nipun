
"use client"

import { Maximize } from "lucide-react";
import Image from "next/image";
import EventTabs from "../components/eventtab";
import CatchyEventCard from "../components/Compete-EventCard";
import { events } from "../data/events";
import Link from "next/link";
import EventCard from "../components/EventCard";
import StatsRow from "../components/dashboard-stats";
import { SmallLeaderboard } from "../components/Sm-Leaderboard";

export default function dashboard(){
    return(
        <main className="max-w-[1196px] mx-auto px-4 sm:px-6 lg:px-0">
             <div className="relative mx-auto mt-8 sm:mt-[60px] mb-12 sm:mb-[96px] h-[200px] sm:h-[240px] md:h-[287px] overflow-hidden w-full max-w-[1196px] rounded-[15px] border border-[#48BAA7] border-[2px]">
                <Image
                    src="/events-banner.png"
                    alt="App Logo"
                    width={1196}
                    height={600}
                    priority
                    className="w-full h-full object-cover object-center"
                />

                <div className="absolute inset-0 flex flex-col justify-center mt-0 px-5 sm:px-10 md:px-[144px]">
                    <span className="font-inter font-bold text-[#CCD6F6] text-[25px] sm:text-[36px] md:text-[45px]">Compete<span className="text-[#48BAA7]">.</span> Prove<span className="text-[#48BAA7]">. Excel.</span></span>
                    <span className="font-inter font-bold text-[#CCD6F6] text-[11px] sm:text-[14px] md:text-[16px] max-w-[600px]">Take part in coding contests, climb the leaderboard and showcase your skills at CSI PCE.</span>
                </div>
            </div> 

            <div>
                <EventTabs/>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-5">
                <div className="min-w-0 w-full">
                    <h2 className="mb-5 border-l-[7px] text-[26px] sm:text-[32px] md:text-[36px] font-semibold pl-3 border-[#48BAA7] mt-10 lg:mt-20">Platform Statistics</h2>
                    <StatsRow/>
                </div>

                <div className="min-w-0 w-full lg:w-auto">
                    <div>
                        <SmallLeaderboard/>
                    </div>
                </div>
            </div>

        </main>
    )
}
