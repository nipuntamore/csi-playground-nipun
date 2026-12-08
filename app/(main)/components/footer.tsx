import Image from 'next/image';
import Link from 'next/link';

export default function AllFooter() {
  return (
    <footer className="mt-20 w-full border-t border-white/10 bg-background text-foreground  px-8 py-6 text-sm text-gray-400 shadow-lg shadow-black/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Left: Logo + Copyright */}
        <div className="flex items-center gap-3">
          <Image
            src="/csi-pce-logo.svg"
            alt="CSI PCE Logo"
            width={70}
            height={40}
          />
          <p>© {new Date().getFullYear()} CSI Playground. All rights reserved.</p>
        </div>

        {/* Right: Links */}
        <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-[#48BAA7] transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-[#48BAA7] transition-colors">
            Contact
          </Link>
        </div>
      </div>      
    </footer>
  );
}
