import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="w-full max-w-[1260px] mx-auto px-3 sm:px-4">
      <div className="relative mx-auto mt-8 sm:mt-[60px] mb-8 sm:mb-[40px] w-full overflow-hidden rounded-[15px] border-[2px] border-[#48BAA7]">
        <Image
          src="/banner-about.png"
          alt="App Logo"
          width={1196}
          height={423}
          priority
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="mb-8 sm:mb-[40px] flex w-full items-center justify-center">
        <div className="h-[2px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#48BAA7] to-transparent opacity-90" />
      </div>

      {/* Equal-width, equal-height two-column grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center gap-4 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] px-5 md:px-8 py-6 text-center md:text-left transition hover:border-white/20">
          <div className="shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="72"
              height="72"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#64E9C9"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="11" r="2.5" />
              <path d="M7.5 19.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4" />
              <circle cx="6.5" cy="7.5" r="2.5" />
              <path d="M2.5 15c0-2 1.5-3.2 3.5-3.4" />
              <circle cx="17.5" cy="7.5" r="2.5" />
              <path d="M21.5 15c0-2-1.5-3.2-3.5-3.4" />
            </svg>
          </div>
          <div className="h-[1.5px] w-20 md:h-20 md:w-[1.5px] shrink-0 bg-white/30" />
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Who we are
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              CSI-PCE is the student chapter of Computer Society of India at
              Pillai College of Engineering.
            </p>
          </div>
        </div>
        
        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center gap-4 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] px-5 md:px-8 py-6 text-center md:text-left transition hover:border-white/20">
          <div className="shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#64E9C9" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                <path d="M12 7a5 5 0 1 0 5 5" />
                <path d="M13 3.055a9 9 0 1 0 7.941 7.945" />
                <path d="M15 6v3h3l3 -3h-3v-3z" />
                <path d="M15 9l-3 3" />
            </svg>
          </div>
          <div className="h-[1.5px] w-20 md:h-20 md:w-[1.5px] shrink-0 bg-white/30" />
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Our Purpose
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              To bridge the gap between academia and industry through knowledge
              sharing, technical growth and a vibrant community.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 items-stretch mt-6">

        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center text-center md:text-left gap-3 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] justify-center px-3 py-5 md:py-6 transition hover:border-white/20">
          <div className="shrink-0">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#64E9C9"
                strokeWidth="1.5"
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
          </div>

          <div>
            <h2 className="text-l font-bold tracking-tight text-white">
              Workshops & Seminars
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Learn from Industry experts
            </p>
          </div>
        </div>

        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center text-center md:text-left gap-3 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] justify-center px-3 py-5 md:py-2 transition hover:border-white/20">
          <div className="shrink-0">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Code slash icon"
                className="h-14 w-14 text-[#48BAA7]"
            >
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
            </svg>
          </div>
          <div>
            <h2 className="text-l font-bold tracking-tight text-white">
              Study Circles
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Learn. Discuss. Improve.
            </p>
          </div>
        </div>

        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center text-center md:text-left gap-3 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] justify-center px-3 py-5 md:py-6 transition hover:border-white/20">
          <div className="shrink-0">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#64E9C9"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Trophy icon"
                className="h-14 w-14 text-[#DCAE0C]"
                >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-l font-bold tracking-tight text-white">
              Technical Events
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Compete. Challenge. Excel.
            </p>
          </div>
        </div>

        <div className="flex h-full min-w-0 w-full flex-col md:flex-row items-center text-center md:text-left gap-3 md:gap-6 rounded-xl border-2 border-[#48BAA7]/60 bg-[#162336] py-5 md:py-6 px-3 transition hover:border-white/20 justify-center">
          <div className="shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#64E9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 7v14" />
                <path d="M16 12h2" />
                <path d="M16 8h2" />
                <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                <path d="M6 12h2" />
                <path d="M6 8h2" />
            </svg>
          </div>
          <div>
            <h2 className="text-l font-bold tracking-tight text-white">
              ByteStream Magazine
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Read. Explore. Be inspired
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="my-8 md:my-10 flex w-full items-center gap-2 sm:gap-4 md:gap-6">
            {/* Left line: fades in from transparent on the left to teal near the text */}
            <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#48BAA7]/60 to-[#48BAA7]" />

            <h2 className="shrink-0 font-inter text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#48BAA7]">
                Our Values
            </h2>

            {/* Right line: solid teal near the text, fading out to transparent on the right */}
            <div className="h-[2px] flex-1 bg-gradient-to-r from-[#48BAA7] via-[#48BAA7]/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-3 items-stretch mt-6 border-2 rounded-xl border-[#48BAA7]/60 bg-[#162336] px-5 md:px-8 py-6 transition hover:border-white/20">
        <div className="flex h-full min-w-0 w-full items-center gap-4 md:gap-6 rounded-xl ">
          <div className="shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#64E9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
                <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
                <path d="M9.7 17l4.6 0" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Learn Together
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Grow as a community.
            </p>
          </div>
        </div>
        
        <div className="flex h-full min-w-0 w-full items-center gap-4 md:gap-6 rounded-xl ">
          <div className="shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#64E9C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Build & Innovate
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Turn ideas into impact.
            </p>
          </div>
        </div>

        <div className="flex h-full min-w-0 w-full items-center gap-4 md:gap-6 rounded-xl ">
          <div className="shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#64E9C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                <path d="m21 3 1 11h-2" />
                <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                <path d="M3 4h8" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Connect with Industry
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300">
              Bridging College and Career
            </p>
          </div>
        </div>
        </div>
      </section>
      <div className="mb-[40px] flex w-full items-center mt-10 justify-center">
        <div className="h-[2px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#48BAA7] to-transparent opacity-90" />
      </div>
      <section>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-3 border-3 rounded-xl mt-8 md:mt-10 p-4 md:p-0 justify-between">
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left">
                <Image
                src="/csi-pce-logo.svg"
                alt="CSI PCE Logo"
                width={240}
                height={160}
                className="m-2 md:m-3 w-28 sm:w-36 md:w-auto h-auto shrink-0"
                />
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl mb-1 text-foreground  ">Be part of the community</h1>
                    <p className="text-foreground ">Join CSI-PCE and take your passion for technology to the next level.</p>
                </div>
            </div>
            <div className="flex w-full md:w-auto flex-col sm:flex-row flex-wrap items-center justify-center m-0 md:m-10 gap-3 sm:gap-5 md:gap-10">
                <Link href="https://tally.so/r/D48kq5" className="flex text-[#CCD6F6] text-m  border-[#48BAA7] font-semibold gap-2 bg-gradient-to-r from-[#48BAA7] to-[#0A192F] rounded-[15px] p-3 hover:border-[#0A192F] hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 ">
                    Join us
                </Link>
                <Link href="https://csi.pce.ac.in/" className="flex text-m text-[#CCD6F6] border-[#48BAA7] font-semibold gap-2 bg-gradient-to-r from-[#48BAA7] to-[#0A192F] rounded-[15px] p-3 hover:border-[#0A192F] hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 ">
                    Visit Official site
                </Link>
            </div>
        
        </div>
      </section>
      <div className="mb-8 sm:mb-[40px] flex w-full items-center justify-center">
        <div className="h-[2px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#CCD6F6] to-transparent opacity-90" />
      </div>
    </main>
  );
}