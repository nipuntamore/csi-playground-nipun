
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
          badge: "bg-background text-foreground border border-border",
          icon: null,
        };
    }
  };

  return (
    <div className="mx-auto mt-12 w-full max-w-4xl">
      <div className="overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-lg">

        <div className="flex items-center justify-between border-b border-border bg-[#48BAA7]/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Overall Leaderboard
            </h2>
            <p className="mt-1 text-sm text-foreground/60">
              Top performers of CSI Playground
            </p>
          </div>

          <Trophy size={30} className="text-[#48BAA7]" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-sm text-foreground/60">
                <th className="px-6 py-4 font-semibold">Rank</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Branch</th>
                <th className="px-6 py-4 font-semibold">Year</th>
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
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${style.badge}`}
                        >
                          {topper.rank}
                        </span>
                        {style.icon}
                      </div>
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      {topper.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-foreground/75">
                      {topper.branch}
                    </td>

                    <td className="px-6 py-4 text-sm text-foreground/75">
                      {topper.year}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border px-6 py-4 text-center text-xs text-foreground/50">
          Keep coding. Keep climbing.
        </div>

      </div>
    </div>
  );
}
