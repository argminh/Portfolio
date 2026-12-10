import { HiHeart } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="py-10 px-4 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
        <p className="text-muted flex items-center gap-2">
          Built with <HiHeart className="text-accent" /> using Next.js & Tailwind CSS
        </p>
        <p className="text-muted font-mono text-xs">
          © {new Date().getFullYear()} Minh Nguyen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
