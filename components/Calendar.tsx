"use client";

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  isWeekend,
  startOfMonth,
  startOfWeek,
  endOfWeek,
  isBefore,
  startOfDay,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  selected: Date | null;
  onSelect: (date: Date) => void;
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
}

export default function Calendar({
  selected,
  onSelect,
  currentMonth,
  onMonthChange,
}: CalendarProps) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const today = startOfDay(new Date());

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-ink">
          {format(currentMonth, "MMMM yyyy")}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={() => onMonthChange(addMonths(currentMonth, -1))}
            className="rounded-full p-1.5 hover:bg-gray-100"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5 text-ink-muted" />
          </button>
          <button
            onClick={() => onMonthChange(addMonths(currentMonth, 1))}
            className="rounded-full p-1.5 hover:bg-gray-100"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5 text-ink-muted" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
          <div key={d} className="py-2 text-xs font-medium text-ink-muted">
            {d}
          </div>
        ))}
        {days.map((day) => {
          const inMonth = isSameMonth(day, currentMonth);
          const disabled =
            !inMonth || isWeekend(day) || isBefore(day, today);
          const isSelected = selected && isSameDay(day, selected);

          return (
            <button
              key={day.toISOString()}
              disabled={disabled}
              onClick={() => onSelect(day)}
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition ${
                isSelected
                  ? "bg-brand font-semibold text-white"
                  : disabled
                  ? "cursor-not-allowed text-gray-300"
                  : isToday(day)
                  ? "font-semibold text-brand ring-1 ring-brand hover:bg-brand-light"
                  : "text-ink hover:bg-brand-light"
              }`}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
