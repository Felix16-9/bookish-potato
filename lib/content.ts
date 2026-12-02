/* ============================================================
   CONTENT: every word on the product pages, the header, the
   product dropdown and the footer lives here, including the text
   inside the mock-UI cards. Icons and images are referenced by
   KEY (see lib/assets.ts), never by path.
   ============================================================ */

import type { AssetKey } from "./assets";
import type { MockSpec, Palette } from "./mock-types";
import { SITE, type ProjectSlug } from "./projects";

const MAIL = `mailto:${SITE.contactEmail}`;

export interface Cta {
  label: string;
  href: string;
  style: "light" | "ghost" | "dark" | "outline";
}

/* ---------------- global chrome ---------------- */

export const CHROME = {
  brand: { name: SITE.name, logo: "icon:logo-mark" as AssetKey },
  nav: {
    product: "Platforms",
    solutions: "Solutions",
    resources: "Resources",
    roadmap: { label: "Roadmap", href: "/#suite" },
    talk: { label: "Talk to the team", href: MAIL },
    secondary: { label: "Pilot program", href: `${MAIL}?subject=Pilot%20program` },
    primary: { label: "Book a demo", href: `${MAIL}?subject=Demo` },
  },
  menu: {
    productsLabel: "Platforms",
    exploreLabel: "Explore",
    explore: [
      { label: "How it works", href: "/#lifecycle" },
      { label: "Scenarios", href: "/#stories" },
      { label: "Ecosystem", href: "/#ecosystem" },
      { label: "Roadmap", href: "/#suite" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  solutions: [
    { label: "Senior living operators", body: "Coordinate staff, residents, and families.", href: "/projects/companion" },
    { label: "Families & home care", body: "Stay in the loop without the paperwork.", href: "/projects/companion" },
    { label: "Clinicians & rehab teams", body: "Remote summaries and gait symmetry.", href: "/projects/sentrivax" },
    { label: "Older adults at risk of falls", body: "Silent-fall and lie-time detection.", href: "/projects/sentrivax" },
    { label: "Blind & low-vision users", body: "A haptic shoreline where edges disappear.", href: "/projects/shoreline" },
    { label: "O&M specialists", body: "A learnable six-cue haptic grammar.", href: "/projects/shoreline" },
  ],
  resources: [
    { label: "How it works", body: "Detect, verify, coordinate, follow up.", href: "/#lifecycle" },
    { label: "Scenarios", body: "Real situations each platform is built for.", href: "/#stories" },
    { label: "Ecosystem", body: "Sensors, phones, and care workflows.", href: "/#ecosystem" },
    { label: "FAQ", body: "Answers for caregivers, users, and investors.", href: "/#faq" },
  ],
  footer: {
    tagline: "Care that keeps up with people.",
    columns: [
      {
        title: "Companion",
        href: "/projects/companion",
        links: ["Caregiver scheduling", "Care plans", "Health analytics", "Communication hub", "Family portal"],
      },
      {
        title: "SentrivaX",
        href: "/projects/sentrivax",
        links: ["Silent-fall detection", "Rehab symmetry", "Mobility decline", "Clinician summaries", "Exit-Car Guard"],
      },
      {
        title: "Shoreline",
        href: "/projects/shoreline",
        links: ["Haptic cane grip", "Six-cue grammar", "Safety Arbiter", "Mobility tokens", "Event log"],
      },
    ],
    resources: {
      title: "Resources",
      links: [
        { label: "How it works", href: "/#lifecycle" },
        { label: "Scenarios", href: "/#stories" },
        { label: "Ecosystem", href: "/#ecosystem" },
        { label: "Roadmap", href: "/#suite" },
        { label: "FAQ", href: "/#faq" },
        { label: "Contact", href: MAIL },
      ],
    },
    partner: {
      title: "Partner with us",
      links: [
        { label: "Pilot sites", href: `${MAIL}?subject=Pilot%20partnership`, chip: "Open" },
        { label: "Investors", href: `${MAIL}?subject=Investment` },
      ],
    },
    legal: "Enterprise-capable architecture, narrow-MVP execution.",
  },
};

/* ---------------- products (dropdown + "the platform" cards) ---------------- */

export interface ProductSummary {
  slug: ProjectSlug;
  name: string;
  menuDesc: string;
  badge?: string;
  icon: AssetKey;
  palette: Palette;
  /** progress bars, stat numbers */
  color: string;
  card: { lead: string; rest: string; mock: MockSpec };
}

export const PRODUCTS: ProductSummary[] = [
  {
    slug: "companion",
    name: "Companion",
    menuDesc: "Care coordination",
    icon: "icon:product-companion",
    palette: "companion",
    color: "#6BB1FF",
    card: {
      lead: "A care coordination platform",
      rest: "that connects caregivers, residents, and families in one place.",
      mock: {
        type: "assignments",
        title: "Today's assignments",
        subtitle: "Maple wing",
        rows: [
          { time: "08:00", task: "Medication round", who: "Dana R.", avatar: "icon:avatar-6", tone: "blue" },
          { time: "10:30", task: "Physical therapy", who: "Luis M.", avatar: "icon:avatar-7", tone: "green", highlight: true },
          { time: "15:30", task: "Family video call", who: "Sam T.", avatar: "icon:avatar-3", tone: "amber" },
        ],
      },
    },
  },
  {
    slug: "sentrivax",
    name: "SentrivaX",
    menuDesc: "Fall & mobility detection",
    icon: "icon:product-sentrivax",
    palette: "sentrivax",
    color: "#B89FFA",
    card: {
      lead: "Fall and mobility detection",
      rest: "that catches the silent falls other wearables miss.",
      mock: {
        type: "fallAlert",
        title: "Candidate fall",
        place: "Room 214 · 2:04 AM",
        sensors: ["Torso", "Left foot", "Right foot"],
        timer: "01:42",
        cta: "Assign responder",
      },
    },
  },
  {
    slug: "shoreline",
    name: "Shoreline",
    menuDesc: "Haptic mobility assistance",
    badge: "Phase 1",
    icon: "icon:product-shoreline",
    palette: "shoreline",
    color: "#5DDFD7",
    card: {
      lead: "A haptic mobility layer",
      rest: "for blind and low-vision users, active where the cane's edge disappears.",
      mock: {
        type: "cues",
        title: "Haptic cues",
        state: "VIRTUAL_SHORELINE",
        cues: [
          { label: "Left" },
          { label: "Center" },
          { label: "Right" },
          { label: "Slow" },
          { label: "Stop", on: true },
          { label: "Re-anchor" },
        ],
      },
    },
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const PLATFORM_SECTION = {
  eyebrow: "The Caretech platform",
  title: "Care doesn't stop at a single alert",
};

/* ---------------- product pages ---------------- */

export interface FeatureItem {
  icon: AssetKey;
  title: string;
  body: string;
  mock: MockSpec;
}

export interface ProductPage {
  slug: ProjectSlug;
  hero: { title: string; sub: string; image: AssetKey; ctas: Cta[] };
  /** B: scroll-driven capabilities */
  capabilities: { eyebrow: string; title: string; items: FeatureItem[] };
  /** C: pinned horizontal "how it works" */
  how: { eyebrow: string; title: string; steps: { title: string; body: string; mock: MockSpec }[] };
  /** 3 linen cards with CTAs (optional) */
  cards?: {
    eyebrow: string;
    title: string;
    ctas: Cta[];
    items: { icon: AssetKey; title: string; body: string; chip?: string }[];
  };
  /** D: 6s auto-advance, mirrored */
  platform: { eyebrow?: string; title: string; items: FeatureItem[] };
  /** E: proof band */
  proof:
    | {
        type: "stories";
        eyebrow: string;
        title: string;
        band: AssetKey;
        items: { headline: string; quote: string; chips: string[]; image: AssetKey }[];
      }
    | {
        type: "stats";
        eyebrow: string;
        title: string;
        band: AssetKey;
        note?: string;
        items: { label: string; value: string; color: string }[];
      };
  /** F */
  faq: { q: string; a: string }[];
}

export const PRODUCT_PAGES: Partial<Record<ProjectSlug, ProductPage>> = {
  companion: {
    slug: "companion",
    hero: {
      title: "Caregiving, coordinated in one place",
      sub: "One system for caregivers, residents, and families: AI-assisted scheduling, living care plans, early health signals, and a shared communication hub.",
      image: "img:companion.hero",
      ctas: [
        { label: "Book a pilot", href: `${MAIL}?subject=Companion%20pilot`, style: "light" },
        { label: "See how it works", href: "#how-it-works", style: "ghost" },
      ],
    },

    capabilities: {
      eyebrow: "Companion capabilities",
      title: "Coordinated care for every role",
      items: [
        {
          icon: "icon:calendar",
          title: "Schedule caregivers automatically",
          body: "AI assigns shifts by skill, availability, and workload, then rebalances in real time when an emergency pulls someone away.",
          mock: {
            type: "assignments",
            title: "Today's assignments",
            subtitle: "Maple wing",
            badge: "Auto-rebalanced",
            rows: [
              { time: "08:00", task: "Medication round", who: "Dana R.", avatar: "icon:avatar-6", tone: "blue" },
              { time: "10:30", task: "Physical therapy", who: "Luis M.", avatar: "icon:avatar-7", tone: "green" },
              { time: "13:00", task: "Wound care", who: "Priya S.", avatar: "icon:avatar-8", tone: "violet", highlight: true },
              { time: "15:30", task: "Family video call", who: "Sam T.", avatar: "icon:avatar-3", tone: "amber" },
            ],
          },
        },
        {
          icon: "icon:clipboard",
          title: "Care plans that stay current",
          body: "Each resident gets one living plan, with medication and therapy reminders that fire on time and update as needs change.",
          mock: {
            type: "carePlan",
            resident: "Margaret Rivera",
            room: "Room 214 · Maple wing",
            avatar: "icon:avatar-1",
            label: "Today's plan",
            items: [
              { label: "Metformin 500 mg", time: "08:00", done: true },
              { label: "Hip mobility exercises", time: "10:30", done: true },
              { label: "Lisinopril 10 mg", time: "14:00" },
              { label: "Evening walk with Luis", time: "18:00" },
            ],
            alert: "Lisinopril due in 15 min · Priya notified",
          },
        },
        {
          icon: "icon:heart-pulse",
          title: "Spot health changes early",
          body: "Wearable and logged data roll up into trends, so rising fall risk or cognitive change is flagged days before it becomes urgent.",
          mock: {
            type: "trend",
            title: "Fall-risk index · Margaret R.",
            metric: "0.62",
            caption: "7-day trend",
            points: [0.31, 0.33, 0.32, 0.38, 0.41, 0.47, 0.55, 0.62],
            flag: "Rising 3 days in a row",
            flagTone: "rose",
          },
        },
        {
          icon: "icon:chat",
          title: "Keep everyone in the loop",
          body: "Chat, video, and shift reminders in one hub, so caregivers, residents, and families share the same picture.",
          mock: {
            type: "chat",
            title: "Margaret's care circle",
            messages: [
              { from: "Dana R.", avatar: "icon:avatar-6", text: "Margaret finished all her mobility exercises this morning." },
              { from: "Elena (daughter)", avatar: "icon:avatar-4", text: "Thank you! Is Thursday's video call still on?", mine: true },
              { from: "Sam T.", avatar: "icon:avatar-3", text: "Yes, 3:30 PM. I'll set up the tablet for her." },
            ],
          },
        },
      ],
    },

    how: {
      eyebrow: "How it works",
      title: "From signal to support in five steps",
      steps: [
        {
          title: "Capture resident data",
          body: "from wearables, shift logs, and care staff, all in one record.",
          mock: {
            type: "sources",
            title: "Data sources",
            rows: [
              { icon: "icon:watch", label: "Wearables", on: true },
              { icon: "icon:clipboard", label: "Shift logs", on: true },
              { icon: "icon:users", label: "Care staff notes", on: true },
              { icon: "icon:heart-pulse", label: "Vitals check-ins", on: false },
            ],
          },
        },
        {
          title: "Match the right caregiver",
          body: "by skill, availability, and workload, every time the schedule changes.",
          mock: {
            type: "match",
            label: "Best match · Wound care",
            person: "Priya Shah",
            role: "LPN · 3 shifts this week",
            avatar: "icon:avatar-8",
            skills: ["Wound care", "Diabetes", "Spanish"],
            bars: [
              { label: "Skill fit", value: 0.94 },
              { label: "Availability", value: 0.8 },
              { label: "Workload balance", value: 0.72 },
            ],
          },
        },
        {
          title: "Predict risk early",
          body: "as analytics flag trends in falls, cognition, and missed care.",
          mock: {
            type: "trend",
            title: "Cognitive check-ins · Arthur B.",
            metric: "−12%",
            caption: "vs. 30-day baseline",
            points: [0.8, 0.78, 0.79, 0.74, 0.72, 0.7, 0.69, 0.66],
            flag: "Review suggested",
            flagTone: "amber",
          },
        },
        {
          title: "Route alerts by role",
          body: "so Admins approve sensitive actions and caregivers get the tasks.",
          mock: {
            type: "route",
            alert: "Fall-risk trend rising",
            detail: "Margaret R. · Room 214",
            icon: "icon:bell",
            rule: "If the action is medical, route to:",
            person: "Jordan Lee",
            role: "Care Admin",
            avatar: "icon:avatar-5",
          },
        },
        {
          title: "Share the right updates",
          body: "with families through a portal that never exposes full medical records.",
          mock: {
            type: "message",
            from: "Companion",
            to: "Rivera family",
            subject: "Update for Margaret",
            body: "Margaret is resting comfortably. A PT review is booked for Thursday at 10:30 AM.",
            chips: ["Care log", "Next step"],
            button: "View in portal",
          },
        },
      ],
    },

    cards: {
      eyebrow: "Platform suite",
      title: "More of Companion, in progress",
      ctas: [
        { label: "Join the pilot", href: `${MAIL}?subject=Companion%20pilot`, style: "dark" },
        { label: "See the roadmap", href: "/#suite", style: "outline" },
      ],
      items: [
        {
          icon: "icon:sparkle",
          title: "Individual Senior Suggestions",
          body: "Personalized activity and care suggestions for each resident.",
          chip: "Prototype",
        },
        {
          icon: "icon:file",
          title: "Story Creator",
          body: "Helps residents and families capture and share life stories.",
          chip: "Test site",
        },
        {
          icon: "icon:users",
          title: "Companion Circle",
          body: "A shared circle connecting residents, families, and caregivers.",
          chip: "Test site",
        },
      ],
    },

    platform: {
      eyebrow: "Platform capabilities",
      title: "Built to run a whole care organization",
      items: [
        {
          icon: "icon:chart",
          title: "Performance & compliance tracking",
          body: "Automated reports surface quality issues and training gaps before an audit does.",
          mock: {
            type: "table",
            title: "Compliance · March",
            columns: ["Report", "Due", "Status"],
            rows: [
              { cells: ["Med administration", "Mar 4"], status: "Filed", tone: "green" },
              { cells: ["Fall incidents", "Mar 8"], status: "In review", tone: "amber" },
              { cells: ["CNA training hours", "Mar 12"], status: "2 gaps", tone: "rose" },
            ],
          },
        },
        {
          icon: "icon:box",
          title: "Resource & inventory management",
          body: "Supplies, rooms, and meals tracked in one place, with automatic reorders when stock runs low.",
          mock: {
            type: "stock",
            title: "Supplies · Maple wing",
            chip: "Auto-reorder on",
            rows: [
              { label: "Nitrile gloves", level: 0.82, note: "12 boxes" },
              { label: "Wound dressings", level: 0.16, note: "Reorder placed" },
              { label: "Incontinence briefs", level: 0.46, note: "4 days left" },
            ],
          },
        },
        {
          icon: "icon:users",
          title: "Family & resident portal",
          body: "Relatives see care logs and health updates and can ask for help, without access to the full medical record.",
          mock: {
            type: "message",
            from: "Family portal",
            to: "Elena Rivera",
            subject: "This week with Margaret",
            body: "3 therapy sessions completed · Sleep steady · Thursday video call confirmed.",
            chips: ["Care log", "Health update", "Request help"],
            button: "Open portal",
          },
        },
        {
          icon: "icon:lock",
          title: "Role-based access, built in",
          body: "SuperAdmin, Admin, Caregiver, Senior, and Family roles keep who can see data separate from who can act on it.",
          mock: {
            type: "roles",
            title: "Access roles",
            roles: ["SuperAdmin", "Admin", "Caregiver", "Senior", "Family"],
            active: 1,
            note: "Approves sensitive actions",
          },
        },
      ],
    },

    proof: {
      type: "stories",
      eyebrow: "Scenarios",
      title: "What coordinated care looks like",
      band: "img:companion.band",
      items: [
        {
          headline: "5 roles, 1 timeline",
          quote: "A fall-risk trend rises over a week. Companion routes it to the Admin, matches a PT to the resident, and shows the family the update.",
          chips: ["Senior living care team", "Illustrative scenario"],
          image: "img:scene-1",
        },
        {
          headline: "No phone tree at 6 a.m.",
          quote: "A caregiver calls in sick. Her residents are reassigned by skill and workload before the morning medication round starts.",
          chips: ["Morning sick call", "Illustrative scenario"],
          image: "img:scene-2",
        },
        {
          headline: "One plan, every reminder",
          quote: "Margaret's medication changes after a doctor's visit. Her plan updates once, and every caregiver's reminders update with it.",
          chips: ["Medication change", "Illustrative scenario"],
          image: "img:scene-3",
        },
        {
          headline: "Family in the loop",
          quote: "Elena lives two states away. She sees therapy sessions and next steps in the portal, and books a video call herself.",
          chips: ["Remote family", "Illustrative scenario"],
          image: "img:scene-4",
        },
        {
          headline: "Audit-ready by default",
          quote: "Before the quarterly review, compliance reports are already filed, with training gaps flagged and assigned.",
          chips: ["Quarterly review", "Illustrative scenario"],
          image: "img:scene-5",
        },
      ],
    },

    faq: [
      {
        q: "What is Companion?",
        a: "Companion is a caregiving coordination platform that connects caregivers, residents, and families through one system, covering scheduling, care plans, health monitoring, and communication.",
      },
      {
        q: "Who can use Companion? Is it for families or senior living facilities?",
        a: "Both. The role-based structure (SuperAdmin, Admin, Caregiver, Senior, Family) lets it scale from a single family managing home care to a full senior living organization managing multiple staff and residents.",
      },
      {
        q: "How does Companion protect sensitive medical information?",
        a: "Medical history is centralized under SuperAdmin oversight, and sensitive activities (like medical-related care tasks) require approval, separating who can view data from who can act on it.",
      },
      {
        q: "Does Companion use AI, or is it just a scheduling tool?",
        a: "Both. AI matches caregivers to residents by skill, availability, and workload, and predictive analytics flag risks like rising fall probability or cognitive change.",
      },
      {
        q: "Can family members see what's happening with their loved one?",
        a: "Yes. The Family Portal shows relatives care logs and health updates and lets them message caregivers, without exposing full medical records.",
      },
      {
        q: "Can one team manage several care sites?",
        a: "Yes. Group and organization management lets a SuperAdmin oversee multiple sites and families from one account.",
      },
    ],
  },
};
