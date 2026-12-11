
const stats = [
    {
        value: '1.1K',
        label: 'Registered Students',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="User group icon"
                className="h-12 w-12 shrink-0 text-[#367AFF] sm:h-14 sm:w-14"
            >
                <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        value: '100+',
        label: 'Problems Available',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Code slash icon"
                className="h-12 w-12 shrink-0 text-[#48BAA7] sm:h-14 sm:w-14"
            >
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
            </svg>
        )
    },
    {
        value: '10+',
        label: 'Contests Conducted',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Trophy icon"
                className="h-12 w-12 shrink-0 text-[#DCAE0C] sm:h-14 sm:w-14"
            >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
        )
    }
];

export default function StatsRow() {
    return (
        <section className="mt-8 w-full">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex min-h-[112px] w-full items-center gap-4 rounded-xl border-2 border-border bg-card px-5 py-5 text-foreground transition hover:border-[#48BAA7]/60 sm:gap-5 sm:px-6"
                    >
                        <div className="flex shrink-0 items-center justify-center">
                            {stat.icon}
                        </div>

                        <div className="min-w-0">
                            <span className="block text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                {stat.value}
                            </span>

                            <span className="mt-1 block text-xs leading-relaxed text-foreground/70 sm:text-sm">
                                {stat.label}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
