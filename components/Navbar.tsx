import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
            <Calendar className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-bold text-ink">Bookish</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="text-sm font-medium text-ink-muted hover:text-ink">
            Product
          </Link>
          <Link href="#integrations" className="text-sm font-medium text-ink-muted hover:text-ink">
            Integrations
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-ink-muted hover:text-ink">
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="btn-ghost hidden sm:inline-flex">
            Log In
          </Link>
          <Link href="/book/brandon/30min" className="btn-primary">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
