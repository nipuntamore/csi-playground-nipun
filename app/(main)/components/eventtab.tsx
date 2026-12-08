"use client";

import { useState } from "react";
import CatchyEventCard from "./Compete-EventCard";
import { events } from "../data/events";
import Upcoming_EventCard from "./upcoming-EventCard";
import { FullLeaderboard } from "./leaderboard";
import EventCard from "./EventCard";

const TABS = ["Upcoming", "Ongoing", "Past Contests", "Leaderboard"] as const;

export default function EventTabs() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Upcoming");

  return (
    <div>
      {/* Outer Teal Pill Container */}
      <div className="inline-flex items-center gap-2 rounded-full bg-[#48BAA7] p-1.5">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all cursor-pointer font-semibold ${
                isActive
                  ? "bg-[#0A192F] text-slate-200 shadow-sm"
                  : "bg-[#65D6C3] text-[#0A192F] hover:bg-[#7DE0CF]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6 text-slate-200">
        {activeTab === "Upcoming" && 
          <main>
          <div className="flex justify-between mt-10">
            <div className="transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(61,165,70,0.6)] rounded-xl">
                {events.map((event) => event.top && (
                    <CatchyEventCard
                    key={event.id}
                    event={event}
                    />
                ))}
            </div>
            <div className="transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(61,165,70,0.6)] rounded-xl">
              {events.map((event) => event.id === 2 && (
                <Upcoming_EventCard
                  key={event.id}
                  event={event}
                />
              ))}
            </div>
          </div>
        </main>
        }

        {activeTab === "Ongoing" && <p className="text-foreground">Ongoing events content</p>}
        {activeTab === "Past Contests" && 
        <div>
          {events.map((event) => event.status === "completed" && (
                <EventCard
                  key={event.id}
                  event={event}
                />
              ))}
        </div>}
        {activeTab === "Leaderboard" && <FullLeaderboard/> }
      </div>
    </div>
  );
}