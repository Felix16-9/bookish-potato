export interface EventType {
  slug: string;
  title: string;
  duration: number;
  description: string;
  color: string;
}

export interface Host {
  username: string;
  name: string;
  title: string;
  avatar: string;
  timezone: string;
  eventTypes: EventType[];
}

export const DEMO_HOST: Host = {
  username: "brandon",
  name: "Brandon Nguyen",
  title: "Software Engineer",
  avatar: "BN",
  timezone: "America/Los_Angeles",
  eventTypes: [
    {
      slug: "30min",
      title: "30 Minute Meeting",
      duration: 30,
      description: "A quick chat to discuss your project or answer questions.",
      color: "#006BFF",
    },
    {
      slug: "intro",
      title: "Intro Call",
      duration: 15,
      description: "Brief introduction call to get acquainted.",
      color: "#8247FF",
    },
    {
      slug: "consultation",
      title: "Consultation",
      duration: 60,
      description: "In-depth consultation session for complex topics.",
      color: "#00A86B",
    },
  ],
};

export function getHost(username: string): Host | null {
  if (username === DEMO_HOST.username) return DEMO_HOST;
  return null;
}

export function getEventType(host: Host, slug: string): EventType | null {
  return host.eventTypes.find((e) => e.slug === slug) ?? null;
}

export function generateTimeSlots(date: Date, duration: number): string[] {
  const slots: string[] = [];
  const day = date.getDay();

  if (day === 0 || day === 6) return slots;

  for (let hour = 9; hour < 17; hour++) {
    for (let min = 0; min < 60; min += duration <= 30 ? 30 : 60) {
      if (hour === 16 && min + duration > 60) continue;
      const h = hour % 12 || 12;
      const ampm = hour < 12 ? "am" : "pm";
      const m = min === 0 ? "00" : String(min);
      slots.push(`${h}:${m}${ampm}`);
    }
  }

  return slots;
}

export const FEATURES = [
  {
    tag: "Scheduling",
    title: "A better way to book your meetings",
    items: [
      {
        title: "Full control over your calendar",
        description:
          "Connect your calendars, set your hours, and control exactly when you're available to meet.",
      },
      {
        title: "Meeting templates for every scenario",
        description:
          "From one-on-one calls to multi-host meetings, pre-built event types make scheduling easy.",
      },
      {
        title: "Automated email & text workflows",
        description:
          "Reduce no-shows with personalized reminders, and let invitees reschedule when needed.",
      },
      {
        title: "Website embeds and routing forms",
        description:
          "Let visitors schedule right from your website. Qualify leads and match them with the right person.",
      },
      {
        title: "Scheduling whenever, wherever",
        description:
          "Access from mobile or browser extension, or use with your favorite tools and integrations.",
      },
      {
        title: "Tools for teams of all sizes",
        description:
          "Grow your business with scheduling that scales. Add teammates and manage access easily.",
      },
    ],
  },
];

export const INTEGRATIONS = [
  "Google Calendar",
  "Outlook",
  "Zoom",
  "Microsoft Teams",
  "Slack",
  "Stripe",
  "Salesforce",
  "HubSpot",
];
