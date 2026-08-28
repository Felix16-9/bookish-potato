import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
              <Calendar className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-ink">Bookish</span>
          </Link>
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} Bookish. Inspired scheduling, built for you.
          </p>
          <div className="flex gap-6 text-sm text-ink-muted">
            <a href="#" className="hover:text-ink">Privacy</a>
            <a href="#" className="hover:text-ink">Terms</a>
            <a href="#" className="hover:text-ink">Help</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
