import Link from "next/link";
import { GitBranch, Link2, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#1f1f1f] bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#FCB800] flex items-center justify-center">
            <span className="text-black text-xs font-black">ZH</span>
          </div>
          <p className="text-sm text-gray-500">
            © {year} Zeeshan Haider. Built with Next.js & AI.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-[#FCB800] transition-colors"
            aria-label="GitHub"
          >
            <GitBranch size={18} />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-[#FCB800] transition-colors"
            aria-label="LinkedIn"
          >
            <Link2 size={18} />
          </Link>
          <Link
            href="mailto:zeeshan@example.com"
            className="text-gray-500 hover:text-[#FCB800] transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
