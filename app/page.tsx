"use client"
import Image from "next/image";
import dashboard from "./(main)/dashboard/page";
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  return (

    <main className="min-h-screen w-full overflow-x-hidden  text-white">
      <section className="relative flex min-h-[75%] sm:min-h-[85dvh] lg:min-h-screen w-full flex-col justify-between bg-[url('/landing-page-bg.png')] bg-cover bg-bottom bg-no-repeat px-4 py-6 sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030917]/85 to-transparent"/>
        <header className="relative z-10 mx-auto flex flex-col w-full max-w-5xl items-center justify-center">
            <Image
              src="/csi-pce-logo.svg"
              alt="App Logo"
              width={200}
              height={200}
              priority
              className="h-14 w-auto object-contain sm:h-20 md:h-24"
            />
            <h1 className="text-teal-400 text-6xl pt-10 font-inter backdrop-blur-smmt-2 bg-gradient-to-b from-cyan-100 via-cyan-300 to-sky-500 bg-clip-text text-2xl font-bold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.45)] sm:text-4xl md:text-5xl pb-5">CSI-PCE Playground</h1> 
            <div className="flex gap-10">
            <button
              type="button"
              onClick={()=>router.push('./dashboard')}
              className="mt-6 rounded-full border border-cyan-400/50 bg-cyan-500/15 px-6 py-3 text-sm font-semibold tracking-wide text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.2)] backdrop-blur-sm transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-400/25 hover:text-white hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] active:scale-95 sm:px-8 sm:py-3.5 sm:text-base "
            >
              <div className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                  <line x1="14" y1="4" x2="10" y2="20" />
                </svg>
                Explore Playground
              </div>
            </button>
            <button
              type="button"
              className="mt-6 rounded-full border border-cyan-400/50 bg-cyan-500/15 px-6 py-3 text-sm font-semibold tracking-wide text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.2)] backdrop-blur-sm transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-400/25 hover:text-white hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] active:scale-95 sm:px-8 sm:py-3.5 sm:text-base "
            >
            <div className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M6 20a6 6 0 0 1 12 0" />
              </svg>
              Login
            </div>
            </button>
            </div>               
        </header>
        
        
      </section>
    </main>
  );  
}