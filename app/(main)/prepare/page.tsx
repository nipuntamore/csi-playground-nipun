
"use client"

import Image from "next/image";
import { Filters } from "../components/filter-questions";
import { Diff_based_buttons } from "../components/difficulty-based-questionbutton";
import FilterCheckboxGroup from "../components/checkbox";
import { QuestionRow } from "../components/question-row";
import SearchBar from "../components/Searchbar";


export default function dashboard(){
    return(
        <main className="max-w-[1196px] mx-auto px-4 sm:px-6 lg:px-0">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-0">
                <div className="w-full lg:w-auto shrink-0">
                    <Filters/>
                </div>

                <div className="w-full min-w-0">
                    <div className="relative ms-auto me-0 mt-8 sm:mt-[60px] mb-8 sm:mb-[45px] h-[200px] sm:h-[240px] md:h-[287px] overflow-hidden w-full max-w-[838px] rounded-[15px] border border-[#48BAA7] border-[2px]">

                        <Image
                            src="/banner-prepare.png"
                            alt="prepare banner for the site"
                            width={1196}
                            height={600}
                            priority
                            className="w-full h-full object-cover object-center"
                        />

                        <div className="absolute inset-0 flex flex-col justify-center mt-0 px-5 sm:px-10 md:px-[72px]">
                            <span className="font-inter font-bold text-[#CCD6F6] text-[27px] sm:text-[36px] md:text-[45px]">
                                Sharpen your<span className="text-[#48BAA7]"> Skills.</span>
                            </span>

                            <span className="font-inter font-bold text-[#CCD6F6] text-[12px] sm:text-[14px] md:text-[16px] max-w-[500px]">
                                Explore a vast collection of coding problems from past contests, academic levels and various topics.
                            </span>
                            <span className="mr-60 mt-10"><SearchBar/></span>
                        </div>
                        
                    </div>

                    

                    <div className="pl-0 sm:pl-6 lg:pl-13 mt-15">
                        <h2 className="mt-8 mb-5 border-l-[7px] border-[#48BAA7] pl-3 text-2xl font-semibold text-foreground sm:mt-12 sm:text-3xl md:text-[36px]">
                            Recommanded for you
                        </h2>
                        <div className="border-3 border-[#48BAA7] rounded-2xl bg-[#48BAA7]/10 mt-10">
                            <QuestionRow/>
                            <QuestionRow/>   
                        </div>
                        
                    </div>
                </div>
            </div>
            
        </main>
    )
}
