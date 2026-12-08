
import { EventData } from "../components/EventCard";


export const events: EventData[] = [
  {
    id: 1,
    top: true,
    title: "Game Of Code",
    description:
      "Kick off Coder of the Year 2026 with GAME OF CODE by CSI-PCE. Tackle DSA and SQL challenges, compete with fellow coders across all years (PCE, BCA, and BSc), and claim your first step toward the title. Code smart, solve fast, and rise to the challenge!",
    small_desc:"Kick off Coder of the Year 2026 with GAME OF CODE by CSI-PCE",
    poster: "/goc.webp",
    poster2:"/GOC-theme.webp",
    date: "11 Dec 2026",
    time: "3 : 30 pm",
    registrationStatus: "open",
    registrationLink: "/register/game-of-code",
    status:"ongoing"
  },

  // Add more events here
  {
    id: 2,
    top:false,
    poster: "/finalsd.jpg",
    title: "Coming soon...",
    description: "The COY Final Showdown 2026 by CSI-PCE is the high-pressure, real-time competitive programming finale crowning the Coder of the Year on 18th March 2026",
    date: "",
    time: "",
    registrationStatus: "open",
    registrationLink: "",
    small_desc: "",
    poster2: "",
    status:"upcoming"
  },
  {
    id: 3,
    top:false,
    poster: "/nxt.jpg",
    title: "NxtFrontier",
    description: "NXTFRONTIER AI BUILDATHON, organized by CSI-PCE, is a hands-on, build-first hackathon where innovation meets execution! Teams of 2–4 members will collaborate to design, develop, and test functional AI agents using Artificial Intelligence, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG). Go beyond ideas, solve real-world challenges, experiment with emerging technologies, and turn your concepts into working prototypes. Build an Agent. Break It. Ship It.",
    date: "4 Dec 2026",
    time: "10:30 am",
    registrationStatus: "closed",
    registrationLink: "",
    small_desc: "",
    poster2: "",
    status:"completed"
  }
];
