"use client";

export default function Footer() {
  return (
    <footer className="bg-black/90 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center text-sm text-[#9f9f9f]">
        © {new Date().getFullYear()} Fahat Bar Khan — Built with ❤️
      </div>
    </footer>
  );
}
