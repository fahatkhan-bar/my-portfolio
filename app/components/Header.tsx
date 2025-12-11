"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 
        flex items-center justify-between
        py--1   /* reduced height */
      ">

        {/* LEFT MENU */}
        <div className="flex items-center gap-8 text-[13px] text-gray-300 leading-none">
          <Link href="#home" className="hover:text-white transition">
            Home
          </Link>

          <span className="text-gray-600">/</span>

          <Link href="#work" className="hover:text-white transition">
            Work
          </Link>

          <span className="text-gray-600">/</span>

          <Link href="#projects" className="hover:text-white transition">
            Projects
          </Link>
        </div>

        {/* CENTER LOGO */}
        <div className="flex justify-center">
          <Image
            src="/logo.png"
            alt="Fahat Bar Khan Logo"
            width={165}    // further reduced
            height={60}
            className="object-contain opacity-90"
            priority
          />
        </div>

        {/* RIGHT MENU */}
        <div className="flex items-center gap-8 text-[13px] text-gray-300 leading-none">
          <Link href="/about" className="hover:text-white transition">
            About
          </Link>

          <span className="text-gray-600">/</span>

          <Link href="#contact" className="hover:text-white transition">
            Contact
          </Link>

          <span className="text-gray-600">/</span>

          <Link href="/resume.pdf" target="_blank" className="hover:text-white transition">
            Download Resume
          </Link>
        </div>
      </div>
    </header>
  );
}
