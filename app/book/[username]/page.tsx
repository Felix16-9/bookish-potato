import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { getHost } from "@/lib/data";

export default function ProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const host = getHost(params.username);
  if (!host) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-light/30 to-white">
      <div className="mx-auto max-w-lg px-6 py-16">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white">
            {host.avatar}
          </div>
          <h1 className="mt-4 text-2xl font-bold text-ink">{host.name}</h1>
          <p className="text-ink-muted">{host.title}</p>
        </div>

        <div className="mt-10 space-y-3">
          <p className="text-sm font-semibold text-ink-muted">Select an event type</p>
          {host.eventTypes.map((event) => (
            <Link
              key={event.slug}
              href={`/book/${host.username}/${event.slug}`}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-card"
            >
              <div>
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: event.color }}
                  />
                  <h3 className="font-semibold text-brand">{event.title}</h3>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{event.description}</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-ink-muted">
                <Clock className="h-4 w-4" />
                {event.duration} min
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-ink-muted">
          Powered by <span className="font-semibold text-brand">Bookish</span>
        </p>
      </div>
    </div>
  );
}
