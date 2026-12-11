
"use client";

import { Crown, Medal, Trophy } from "lucide-react";

export function FullLeaderboard() {
  const toppers = [
    { id: 1, name: "A", rank: 1, branch: "CE", year: "TY" },
    { id: 2, name: "B", rank: 2, branch: "IT", year: "SY" },
    { id: 3, name: "C", rank: 3, branch: "IT", year: "FY" },
    { id: 4, name: "D", rank: 4, branch: "ECS", year: "SY" },
    { id: 5, name: "E", rank: 5, branch: "CE", year: "IT" },
    { id: 6, name: "F", rank: 6, branch: "ECS", year: "LY" },
    { id: 7, name: "G", rank: 7, branch: "IT", year: "SY" },
    { id: 8, name: "H", rank: 8, branch: "IT", year: "SY" },
    { id: 9, name: "I", rank: 9, branch: "CE", year: "TY" },
    { id: 10, name: "J", rank: 10, branch: "IT", year: "TY" },
    { id: 11, name: "K", rank: 11, branch: "CE", year: "FY" },
  ];

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          row: "bg-amber-400/15 border-l-4 border-l-amber-400",
          badge: "bg-amber-400 text-[#422006]",
          icon: <Crown size={17} className="text-amber-500" />,
        };
      case 2:
        return {
          row: "bg-slate-400/15 border-l-4 border-l-slate-400",
          badge: "bg-slate-300 text-slate-800",
          icon: <Medal size={17} className="text-slate-400" />,
        };
      case 3:
        return {
          row: "bg-orange-500/15 border-l-4 border-l-orange-600",
          badge: "bg-orange-400 text-orange-950",
          icon: <Medal size={17} className="text-orange-500" />,
        };
      default:
        return {
          row: "border-l-4 border-l-transparent hover:bg-[#48BAA7]/10",
          badge: "border border-border bg-background text-foreground",
          icon: null,
        };
    }
  };

  return (
    <section className="mx-auto mt-8 w-full max-w-4xl min-w-0 sm:mt-12">
      <div className="w-full overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-lg">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-border bg-[#48BAA7]/10 px-4 py-5 sm:px-6">
          <div className="min-w-0">
            <h2 className="text-lg font-bold sm:text-2xl">
              Overall Leaderboard
            </h2>
            <p className="mt-1 text-xs text-foreground/60 sm:text-sm">
              Top performers of CSI Playground
            </p>
          </div>

          <Trophy
            size={28}
            className="shrink-0 text-[#48BAA7] sm:h-8 sm:w-8"
          />
        </div>

        {/* Leaderboard Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-xs text-foreground/60 sm:text-sm">
                <th className="w-[22%] px-4 py-4 font-semibold sm:px-6">
                  Rank
                </th>
                <th className="w-[34%] px-4 py-4 font-semibold sm:px-6">
                  Name
                </th>
                <th className="w-[22%] px-4 py-4 font-semibold sm:px-6">
                  Branch
                </th>
                <th className="w-[22%] px-4 py-4 font-semibold sm:px-6">
                  Year
                </th>
              </tr>
            </thead>

            <tbody>
              {toppers.map((topper) => {
                const style = getRankStyle(topper.rank);

                return (
                  <tr
                    key={topper.id}
                    className={`border-b border-border/60 transition-colors last:border-b-0 ${style.row}`}
                  >
                    <td className="px-4 py-3 sm:px-6 sm:py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold sm:text-sm ${style.badge}`}
                        >
                          {topper.rank}
                        </span>
                        {style.icon}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-sm font-semibold sm:px-6 sm:py-4 sm:text-base">
                      {topper.name}
                    </td>

                    <td className="px-4 py-3 text-xs text-foreground/75 sm:px-6 sm:py-4 sm:text-sm">
                      {topper.branch}
                    </td>

                    <td className="px-4 py-3 text-xs text-foreground/75 sm:px-6 sm:py-4 sm:text-sm">
                      {topper.year}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-border px-4 py-4 text-center text-xs text-foreground/50 sm:px-6">
          Keep coding. Keep climbing.
        </div>

      </div>
    </section>
  );
}
