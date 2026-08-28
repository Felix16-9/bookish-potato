"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Clock, Globe, ArrowLeft, CheckCircle2 } from "lucide-react";
import Calendar from "./Calendar";
import { EventType, Host, generateTimeSlots } from "@/lib/data";

interface BookingWidgetProps {
  host: Host;
  event: EventType;
}

type Step = "datetime" | "details" | "confirmed";

export default function BookingWidget({ host, event }: BookingWidgetProps) {
  const [step, setStep] = useState<Step>("datetime");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", notes: "" });

  const timeSlots = selectedDate ? generateTimeSlots(selectedDate, event.duration) : [];

  function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setStep("confirmed");
  }

  if (step === "confirmed") {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-elevated">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
        <h2 className="mt-6 text-2xl font-bold text-ink">You are scheduled!</h2>
        <p className="mt-2 text-ink-muted">
          A calendar invitation has been sent to your email address.
        </p>
        <div className="mt-8 rounded-xl bg-gray-50 p-6 text-left">
          <p className="font-semibold text-ink">{event.title}</p>
          <p className="mt-2 text-sm text-ink-muted">
            {selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}
          </p>
          <p className="mt-1 text-sm text-ink-muted">with {host.name}</p>
        </div>
        <button
          onClick={() => {
            setStep("datetime");
            setSelectedDate(null);
            setSelectedTime(null);
            setForm({ name: "", email: "", notes: "" });
          }}
          className="btn-outline mt-8"
        >
          Schedule another event
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-elevated">
      <div className="grid md:grid-cols-[320px_1fr]">
        {/* Left panel — event info */}
        <div className="border-b border-gray-100 bg-gray-50/50 p-8 md:border-b-0 md:border-r">
          {step === "details" && (
            <button
              onClick={() => setStep("datetime")}
              className="mb-4 flex items-center gap-1 text-sm font-medium text-brand hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          )}

          <div
            className="mb-4 h-1 w-12 rounded-full"
            style={{ backgroundColor: event.color }}
          />
          <p className="text-sm text-ink-muted">{host.name}</p>
          <h1 className="mt-1 text-xl font-bold text-ink">{event.title}</h1>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Clock className="h-4 w-4 shrink-0" />
              {event.duration} min
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Globe className="h-4 w-4 shrink-0" />
              Pacific Time - US & Canada
            </div>
            {selectedDate && selectedTime && (
              <div className="flex items-start gap-3 text-sm font-medium text-ink">
                <span className="mt-0.5">📅</span>
                {format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}
              </div>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            {event.description}
          </p>
        </div>

        {/* Right panel — booking steps */}
        <div className="p-8">
          {step === "datetime" && (
            <>
              <h2 className="text-lg font-semibold text-ink">Select a Date & Time</h2>
              <div className="mt-6 grid gap-8 lg:grid-cols-2">
                <Calendar
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  currentMonth={currentMonth}
                  onMonthChange={setCurrentMonth}
                />
                <div>
                  {selectedDate ? (
                    <>
                      <p className="mb-3 text-sm font-medium text-ink">
                        {format(selectedDate, "EEEE, MMMM d")}
                      </p>
                      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => {
                              setSelectedTime(time);
                              setStep("details");
                            }}
                            className="w-full rounded-md border border-brand py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-ink-muted">
                      Select a date to see available times.
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {step === "details" && (
            <>
              <h2 className="text-lg font-semibold text-ink">Enter Details</h2>
              <form onSubmit={handleConfirm} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-ink">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-ink">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-ink">
                    Please share anything that will help prepare for our meeting.
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    placeholder="Optional notes..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-3">
                  Schedule Event
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
