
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
    <div className="w-full min-w-0">

      {/* Tabs */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="inline-flex min-w-max items-center gap-1.5 rounded-full bg-[#48BAA7] p-1.5 sm:gap-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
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
      </div>

      {/* Tab Content */}
      <div className="mt-6 w-full min-w-0">

        {/* Upcoming Events */}
        {activeTab === "Upcoming" && (
          <section className="mt-8 grid w-full min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] lg:gap-5">

            <div className="w-full min-w-0 overflow-hidden rounded-xl transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(61,165,70,0.3)]">
              {events.map((event) =>
                event.top && (
                  <CatchyEventCard
                    key={event.id}
                    event={event}
                  />
                )
              )}
            </div>

            <div className="w-full min-w-0 overflow-hidden rounded-xl transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(61,165,70,0.3)]">
              {events.map((event) =>
                event.id === 2 && (
                  <Upcoming_EventCard
                    key={event.id}
                    event={event}
                  />
                )
              )}
            </div>

          </section>
        )}

        {/* Ongoing Events */}
        {activeTab === "Ongoing" && (
          <p className="text-foreground">
            Ongoing events content
          </p>
        )}

        {/* Past Contests */}
        {activeTab === "Past Contests" && (
          <div className="flex w-full min-w-0 flex-col gap-5">
            {events.map((event) =>
              event.status === "completed" && (
                <EventCard
                  key={event.id}
                  event={event}
                />
              )
            )}
          </div>
        )}

        {/* Leaderboard */}
        {activeTab === "Leaderboard" && (
          <div className="w-full min-w-0 overflow-x-auto">
            <FullLeaderboard />
          </div>
        )}

      </div>
    </div>
  );
}
