import { maxHeaderSize } from "http";
import Image from "next/image";
import StatsRow from "../components/dashboard-stats";
import {events} from "../data/events"
import Link from "next/link";
import EventCard from "../components/EventCard";
import { ArrowRight } from "lucide-react";
import { Diff_based_buttons } from "../components/difficulty-based-questionbutton"; 

export default function dashboard(){
    return(
        <main className="mx-auto w-full max-w-[1196px] px-4 md:px-0">
            <div className="relative mx-auto mt-8 mb-12 min-h-[340px] w-full max-w-[1196px] overflow-hidden rounded-[15px] border-2 border-[#48BAA7] sm:min-h-[380px] md:mt-[60px] md:mb-[96px] md:min-h-0">
                <Image
                    src="/banner-dashboard.png"
                    alt="App Logo"
                    width={1195.75}
                    height={423.16}
                    priority
                    className="h-[340px] w-full object-cover sm:h-[380px] md:h-auto"
                />
                <div className="absolute inset-0 flex flex-col justify-center px-4 py-6 sm:px-8 md:mt-[69px] md:justify-start md:px-0 md:py-0 md:mx-[clamp(32px,12.06%,144px)]">
                    <span className="font-inter text-3xl font-bold leading-tight text-[#CCD6F6] sm:text-5xl md:text-[64px]">Think<span className="text-[#48BAA7]">.</span> Code<span className="text-[#48BAA7]">. Compete.</span></span>
                    <span className="mt-2 max-w-3xl font-inter text-sm font-bold leading-relaxed text-[#CCD6F6] sm:text-lg md:mt-0 md:text-[24px]">Practice programming, solve challenges, sharpen your skills and compete with fellow developers at PCE.</span>
                    <div className="mt-3 flex flex-wrap gap-3 sm:gap-5 md:mt-0 md:gap-20">
                        <Link href="/prepare" className="text-[#CCD6F6] mt-3 flex items-center text-sm font-semibold gap-2 border-[2px] sm:text-base md:mt-[28px] border-[#48BAA7] rounded-[15px] p-3 bg-gradient-to-r from-[#00CDBF] to-[#0A192F] mt-[28px] hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 hover:border-[#0A192F]">
                            Explore problems 
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-label="Arrow up-left icon"
                                >
                                <path d="M17 17 7 7" />
                                <path d="M17 7H7v10" />
                            </svg>
                        </Link>
                        <Link href="compete" className="text-[#CCD6F6] mt-3 flex items-center text-sm border-[2px] sm:text-base md:mt-[28px] border-[#48BAA7] font-semibold gap-2 border-gradient-to-r from-[#00CDBF] to-[#0A192F] rounded-[15px] p-3 mt-[28px] hover:border-[#0A192F] hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 ">
                            View Events
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-label="Calendar days icon"
                                >
                                <path d="M8 2v4" />
                                <path d="M16 2v4" />
                                <rect width="18" height="18" x="3" y="4" rx="2" />
                                <path d="M3 10h18" />
                                <path d="M8 14h.01" />
                                <path d="M12 14h.01" />
                                <path d="M16 14h.01" />
                                <path d="M8 18h.01" />
                                <path d="M12 18h.01" />
                                <path d="M16 18h.01" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            
            <h2 className="mb-5 border-l-[7px] border-[#48BAA7] pl-3 text-2xl font-semibold sm:text-3xl md:text-[36px]">Platform Statistics</h2>
            <StatsRow/>
            <h2 className="mt-10 mb-5 border-l-[7px] border-[#48BAA7] pl-3 text-2xl font-semibold  sm:mt-12 sm:text-3xl md:text-[36px]">Explore Practice</h2> 
            <Diff_based_buttons/>
         
            <div className="mt-12 rounded-[15px] border border-[#172741] bg-card p-4 transition-shadow sm:mt-18 sm:p-6 duration-300 hover:shadow-[0_0_20px_rgba(61,165,70,0.6)]">
                <div className="mb-5 flex items-center gap-3 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="#46e5b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <circle cx="8" cy="14" r="0.8" fill="#46e5b8" stroke="none" />
                    <circle cx="12" cy="14" r="0.8" fill="#46e5b8" stroke="none" />
                    <circle cx="16" cy="14" r="0.8" fill="#46e5b8" stroke="none" />
                    <circle cx="8" cy="18" r="0.8" fill="#46e5b8" stroke="none" />
                    <circle cx="12" cy="18" r="0.8" fill="#46e5b8" stroke="none" />
                    <circle cx="16" cy="18" r="0.8" fill="#46e5b8" stroke="none" />
                </svg>
                <span className="text-xl sm:text-2xl">Featured Events</span></div>
                
                <div>
                    {events.map((event) =>
                        event.top && (
                        <EventCard
                            key={event.id}
                            event={event}
                        />
                        )
                    )}
                </div>
            </div>

            <div className="mt-12 sm:mt-20 ">
                <span className="text-inter text-3xl font-bold text-foreground sm:text-4xl md:text-[40px]">Who are we <span className="text-[#48BAA7]">?</span></span>
                <p className="mb-5"><span className="text-[#48BAA7] text-xl ">More Than a Chapter. A Community of Innovators.</span></p>
                <p className="mb-2 text-sm font-semibold leading-relaxed text-foreground sm:text-base">The Computer Society of India – Pillai College of Engineering (CSI-PCE) is a premier student-driven technical chapter established in 2010, recognized as one of the largest student bodies in the Mumbai Chapter. Dedicated to fostering innovation, technical excellence, and collaborative learning, CSI-PCE empowers aspiring engineers through flagship hackathons, intense competitive coding circuits such as Code Arena and Coder of the Year (COY), hands-on development workshops, and its annual tech publication, ByteStream.</p>
                <p className="text-sm font-semibold leading-relaxed text-foreground sm:text-base">Built exclusively for this vibrant community, the CSI Playground app serves as an interactive hub to level up your programming skills, compete with peers, and stay plugged into campus tech culture. Whether you are sharpening your Data Structures and Algorithms (DSA), practicing SQL queries, solving technical riddles, or gearing up for upcoming chapter competitions, the platform bridges classroom theory with real-world problem-solving—helping students code smarter, track their progress, and rise through the ranks.</p>
                <Link href="https://csi.pce.ac.in" className="bg-gradient-to-r from-teal-500 to-teal-700 text-white hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 inline-flex gap-2 p-3 mt-5 ml-2 rounded-3xl font-bold items-center">Visit us <ArrowRight size={19}/></Link>

                <div className="mt-10 mb-20 sm:mb-30">
                    <span className="text-inter text-[40px] font-bold text-foreground">Coder of the Year</span>
                    <p className="mb-5"><span className="text-[#48BAA7] text-xl"> Think Fast. Code Smart. Rise Above.</span></p>
                    <p className="text-foreground font-semibold">Coder of the Year (COY) is a flagship competitive coding initiative by CSI-PCE, organized in collaboration with the Coder's Club to encourage problem-solving, logical thinking and competitive programming among students across all engineering branches. Through multiple rounds of challenging coding competitions, participants test their programming abilities, compete with fellow developers and push their limits to earn the prestigious title of Coder of the Year.</p>
                </div>
                
            </div>
        </main>
    )
}
