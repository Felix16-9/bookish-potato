import Link from "next/link";
import { DEMO_HOST } from "@/lib/data";
import { Calendar, Clock, Copy, ExternalLink, Plus } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="text-xl font-bold text-brand">
            Bookish
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
              BN
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-ink">Event Types</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Manage your scheduling links and availability.
            </p>
          </div>
          <button className="btn-primary gap-2">
            <Plus className="h-4 w-4" /> Create
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {DEMO_HOST.eventTypes.map((event) => (
            <div
              key={event.slug}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div
                  className="h-10 w-1 rounded-full"
                  style={{ backgroundColor: event.color }}
                />
                <div>
                  <h3 className="font-semibold text-ink">{event.title}</h3>
                  <div className="mt-1 flex items-center gap-3 text-sm text-ink-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {event.duration} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> Weekdays 9am–5pm
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-ghost gap-1 text-brand">
                  <Copy className="h-4 w-4" /> Copy link
                </button>
                <Link
                  href={`/book/${DEMO_HOST.username}/${event.slug}`}
                  className="btn-ghost gap-1 text-brand"
                >
                  <ExternalLink className="h-4 w-4" /> View
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="font-semibold text-ink">Your booking page</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Share this link so others can book time with you.
          </p>
          <div className="mt-4 flex items-center gap-3 rounded-lg bg-gray-50 px-4 py-3">
            <code className="flex-1 text-sm text-brand">
              bookish.app/book/{DEMO_HOST.username}
            </code>
            <button className="text-sm font-semibold text-brand hover:underline">
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
