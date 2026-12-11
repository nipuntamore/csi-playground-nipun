
"use client";

import Image from "next/image";
import EventTabs from "../components/eventtab";
import StatsRow from "../components/dashboard-stats";
import { SmallLeaderboard } from "../components/Sm-Leaderboard";

export default function dashboard() {
    return (
        <main className="mx-auto w-full max-w-[1196px] px-4 sm:px-6 lg:px-0">

            {/* Events Banner */}
            <div className="relative mx-auto mt-8 mb-12 h-[200px] w-full overflow-hidden rounded-[15px] sm:mt-[60px] sm:mb-[96px] sm:h-[240px] md:h-[287px]">

                <Image
                    src="/events-banner.png"
                    alt="Events Banner"
                    width={1196}
                    height={600}
                    priority
                    className="h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-10 md:px-[clamp(40px,12.06%,144px)]">
                    <span className="font-inter text-[25px] font-bold text-[#CCD6F6] sm:text-[36px] md:text-[45px]">
                        Compete<span className="text-[#48BAA7]">.</span> Prove<span className="text-[#48BAA7]">. Excel.</span>
                    </span>

                    <span className="max-w-[600px] font-inter text-[11px] font-bold text-[#CCD6F6] sm:text-[14px] md:text-[16px]">
                        Take part in coding contests, climb the leaderboard and showcase your skills at CSI PCE.
                    </span>
                </div>
            </div>

            {/* Event Tabs */}
            <section className="w-full min-w-0">
                <EventTabs />
            </section>

            {/* Statistics + Leaderboard */}
            <section className="mt-10 grid w-full min-w-0 grid-cols-1 items-start gap-8 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">

                {/* Platform Statistics */}
                <div className="w-full min-w-0">
                    <h2 className="mb-5 border-l-[7px] border-[#48BAA7] pl-3 text-[26px] font-semibold sm:text-[32px] md:text-[36px]">
                        Platform Statistics
                    </h2>

                    <StatsRow />
                </div>

                {/* Small Leaderboard */}
                <div className="w-full min-w-0">
                    <SmallLeaderboard />
                </div>

            </section>

        </main>
    );
}
