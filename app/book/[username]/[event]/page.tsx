import Link from "next/link";
import { notFound } from "next/navigation";
import BookingWidget from "@/components/BookingWidget";
import { getEventType, getHost } from "@/lib/data";

export default function BookingPage({
  params,
}: {
  params: { username: string; event: string };
}) {
  const host = getHost(params.username);
  if (!host) notFound();

  const event = getEventType(host, params.event);
  if (!event) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-light/30 to-white py-10">
      <div className="mb-6 text-center">
        <Link href="/" className="text-sm font-semibold text-brand hover:underline">
          Bookish
        </Link>
      </div>
      <BookingWidget host={host} event={event} />
      <p className="mt-8 text-center text-xs text-ink-muted">
        Cookie settings · Report abuse
      </p>
    </div>
  );
}
