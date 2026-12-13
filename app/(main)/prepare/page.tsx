
"use client";

import Image from "next/image";
import { Filters } from "../components/filter-questions";
import { Diff_based_buttons } from "../components/difficulty-based-questionbutton";
import FilterCheckboxGroup from "../components/checkbox";
import { QuestionRow } from "../components/question-row";
import SearchBar from "../components/Searchbar";

export default function prepare() {
    return (
        <main className="mx-auto w-full max-w-[1196px] px-4 sm:px-6 lg:px-0">
            <div className="flex flex-col gap-8 lg:flex-row lg:gap-6">

                {/* Sidebar */}
                <aside className="w-full shrink-0 lg:w-[280px]">
                    <Filters />
                </aside>

                {/* Main Content */}
                <section className="w-full min-w-0 flex-1">

                    {/* Banner */}
                    <div className="
                        relative mx-auto mt-8 mb-8
                        h-[220px] w-full max-w-[838px]
                        overflow-hidden rounded-[15px]
                        
                        sm:mt-[60px] sm:mb-[45px]
                        sm:h-[240px] md:h-[287px]
                    ">
                        <Image
                            src="/banner-prepare.png"
                            alt="Prepare banner for the site"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 838px"
                            className="object-cover object-center [.light_&]:invert-[0.92] [.light_&]:hue-rotate-180"
                        />

                        {/* Banner Content */}
                        <div className="
                            absolute inset-0 flex flex-col
                            justify-center px-5
                            sm:px-10 md:px-[72px]
                        ">
                            <span className="
                                font-inter font-bold
                                text-[25px] text-foreground
                                sm:text-[36px] md:text-[45px]
                            ">
                                Sharpen your
                                <span className="text-[#48BAA7]">
                                    {" "}Skills.
                                </span>
                            </span>

                            <span className="
                                mt-2 max-w-[500px]
                                font-inter text-[12px]
                                font-bold text-foreground
                                sm:text-[14px] md:text-[16px]
                            ">
                                Explore a vast collection of coding problems
                                from past contests, academic levels and
                                various topics.
                            </span>

                            <div className="
                                mt-5 w-full max-w-[420px]
                                sm:mt-7
                            ">
                                <SearchBar />
                            </div>
                        </div>
                    </div>

                    {/* Recommended Questions */}
                    <div className="
                        mt-8 w-full min-w-0
                        lg:pl-6 xl:pl-10
                    ">
                        <h2 className="
                            mb-5 border-l-[7px]
                            border-[#48BAA7] pl-3
                            text-2xl font-semibold
                            text-foreground
                            sm:text-3xl md:text-[36px]
                        ">
                            Recommended for you
                        </h2>

                        <div className="
                            mt-8 w-full min-w-0
                            overflow-hidden rounded-2xl
                            border-2 border-[#48BAA7]
                            bg-[#48BAA7]/10
                        ">
                            <QuestionRow />
                            <QuestionRow />
                        </div>
                    </div>

                </section>
            </div>
        </main>
    );
}
