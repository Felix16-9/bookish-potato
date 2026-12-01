export const SITE = {
  name: "Caretech Portfolio",
  tagline: "Platforms for safer aging, recovery, and independent mobility.",
  contactEmail: "hello@example.com",
};

export type ProjectSlug = "companion" | "sentrivax" | "shoreline";
export type Priority = "High" | "Good" | "Lower" | "MUST";

export interface Feature {
  title: string;
  priority: Priority;
  why: string;
}

export interface Step {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  short: string;
  badge?: string;
  category: string;
  oneLiner: string;
  headline: string;
  why: string;
  what: string;
  how: string;
  quote?: string;
  featureHeading: string;
  features: Feature[];
  steps: Step[];
  moat: string[];
  roadmapHeading: string;
  roadmap: { title: string; status: string; body?: string }[];
  faqs: Faq[];
  positioning: string;
  audiences: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "companion",
    name: "Companion",
    short: "Companion",
    category: "Caregiving coordination",
    oneLiner:
      "An AI-assisted caregiving coordination platform for senior living, connecting caregivers, residents, and families.",
    headline: "Caregiving, coordinated in one place",
    why: "Caregiving today is fragmented: scheduling is manual, care plans live in silos, health changes go unnoticed until they're urgent, and families are left out of the loop.",
    what: "A centralized platform with resident dashboards, AI-driven scheduling, predictive health analytics, and a family and caregiver communication hub.",
    how: "Data flows from wearables and manual inputs into a predictive analytics engine, which drives automated alerts and care-plan updates, surfaced through role-based dashboards for Admin, Caregiver, Senior, and Family.",
    featureHeading: "Coordinated care for every role",
    features: [
      {
        title: "Dynamic Caregiver Scheduling & Optimization",
        priority: "High",
        why: "AI-assigned scheduling by skill, availability, and workload, with real-time updates for emergencies.",
      },
      {
        title: "Resident-Centric Care Plans",
        priority: "High",
        why: "Centralized dashboards with automatic medication and therapy alerts.",
      },
      {
        title: "Predictive Health Analytics",
        priority: "High",
        why: "Wearable-driven trend detection for fall risk and cognitive change.",
      },
      {
        title: "Seamless Communication Hub",
        priority: "Good",
        why: "Chat and video, shift reminders, and feedback loops.",
      },
      {
        title: "Performance & Compliance Tracking",
        priority: "Good",
        why: "Automated reports for quality control and training gaps.",
      },
      {
        title: "Resource & Inventory Management",
        priority: "Good",
        why: "Supply, room, and meal tracking with auto-reorder.",
      },
      {
        title: "Family & Resident Portal",
        priority: "Good",
        why: "Care logs, health updates, and assistance requests.",
      },
    ],
    steps: [
      {
        title: "Capture",
        body: "Resident and caregiver data enters through wearables, manual logs, or care staff.",
      },
      {
        title: "Match",
        body: "The AI scheduling engine matches caregivers to residents by need, skill, and workload.",
      },
      {
        title: "Predict",
        body: "Predictive analytics flags risk trends: falls, cognitive decline, and missed care.",
      },
      {
        title: "Route",
        body: "Alerts route to the right role. Admins approve sensitive actions; caregivers execute tasks.",
      },
      {
        title: "Share",
        body: "The Family and Resident Portal surfaces relevant updates without exposing full medical detail.",
      },
    ],
    moat: [
      "Deep role-based access control (SuperAdmin → Admin → Caregiver → Senior → Family) with clear separation of sensitive-action authority.",
      "Group and organization management lets a SuperAdmin scale across multiple care sites and families.",
      "Centralized medical history under SuperAdmin oversight, with Admin-level activity creation: separation of duties as a security feature, not just a UI nicety.",
    ],
    roadmapHeading: "Platform suite: in-progress additions",
    roadmap: [
      { title: "Individual Senior Suggestions", status: "Prototype", body: "Personalized activity and care suggestions for each resident." },
      { title: "Story Creator", status: "Test site", body: "Helps residents and families capture and share life stories." },
      { title: "Companion Circle", status: "Test site", body: "A shared circle connecting residents, families, and caregivers." },
      { title: "Real-time alerts & messaging", status: "Planned" },
      { title: "Wearable / IoT integration", status: "Planned" },
      { title: "Native mobile app", status: "Planned" },
      { title: "Accessible UI design", status: "Planned" },
    ],
    faqs: [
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
        a: "Medical history is centralized under SuperAdmin oversight, and sensitive activities (like medical-related care tasks) require SuperAdmin approval, separating who can view data from who can act on it.",
      },
      {
        q: "Does Companion use AI, or is it just a scheduling tool?",
        a: "Both. AI is used for caregiver-to-resident matching (based on skill, availability, and workload) and for predictive health analytics that flag risks like fall probability or cognitive changes.",
      },
      {
        q: "Can family members see what's happening with their loved one?",
        a: "Yes. The Family Portal gives relatives visibility into care logs and health updates and lets them communicate directly with caregivers, without exposing full medical records.",
      },
    ],
    positioning: "One coordinated system for every role in senior care.",
    audiences: ["Senior living operators", "Caregivers", "Residents", "Families"],
  },
  {
    slug: "sentrivax",
    name: "SentrivaX / GaitGuard",
    short: "SentrivaX",
    category: "Fall, mobility & rehab",
    oneLiner:
      "A connected fall, mobility, and rehab platform built around upper-torso sensing, footwear corroboration, and caregiver workflow.",
    headline: "Catch the falls that other wearables miss",
    why: "Falls, missed silent falls, long lie-time, rehab asymmetry, and mobility decline are expensive, painful problems in aging and post-acute care.",
    what: "A full-stack medtech platform: a chest device, left and right foot sensing, a mobile registrar, cloud, and a caregiver and clinician dashboard.",
    how: "Torso motion creates the candidate event, footwear corroborates support loss, and the app and cloud turn events into alerts, summaries, and follow-up actions.",
    quote:
      "Best first wedge: silent-fall/no-recovery + rehab symmetry + mobility decline + telemedicine-ready summaries.",
    featureHeading: "Feature lanes, prioritized",
    features: [
      {
        title: "Silent-Fall / No-Recovery + Lie-Time + Orchestrator Lite",
        priority: "High",
        why: "Detects falls with no recovery and tracks lie-time so help arrives sooner.",
      },
      {
        title: "Rehab Symmetry / Tele-rehab",
        priority: "High",
        why: "Left/right gait asymmetry tracking for post-stroke and post-ortho recovery.",
      },
      {
        title: "Mobility Decline / Fall-Risk / Frailty",
        priority: "High",
        why: "Longitudinal trends that surface decline before it becomes a fall.",
      },
      {
        title: "Telemedicine / Cloud Clinician Summary",
        priority: "High",
        why: "Telemedicine-ready summaries clinicians can act on remotely.",
      },
      {
        title: "Orthostatic-Risk Reminder / Exit-Car Guard",
        priority: "Good",
        why: "Context-aware prompts at high-risk transitions like standing up or exiting a car.",
      },
      {
        title: "Diabetic-Foot Lite, Performance Sporting, KOA/PAD pilots",
        priority: "Good",
        why: "Adjacent pilots that reuse the same footwear sensing pipeline.",
      },
      {
        title: "Smart socks, smart-home synergy, neuro AI, energy harvesting",
        priority: "Lower",
        why: "Longer-horizon extensions once the core platform is proven.",
      },
    ],
    steps: [
      {
        title: "Sense",
        body: "The chest device senses a candidate fall event from upper-torso motion.",
      },
      {
        title: "Corroborate",
        body: "Left and right footwear sensors corroborate a support-loss state.",
      },
      {
        title: "Verify",
        body: "Context-aware veto/confirm logic checks standing-, seated-, and reclined-supported states.",
      },
      {
        title: "Process",
        body: "The mobile registrar and cloud process the confirmed event.",
      },
      {
        title: "Act",
        body: "The caregiver and clinician dashboard receives the alert, summary, and follow-up action.",
      },
    ],
    moat: [
      "Core architecture: upper-torso candidate-event sensing + footwear-derived corroboration + caregiver/app connectivity.",
      "Differentiator: context-aware veto/confirm logic across supported states.",
      "Moat breadth: patent + embedded know-how + workflow design + longitudinal data + clinician/caregiver integration.",
    ],
    roadmapHeading: "Launch wedge, then expand",
    roadmap: [
      { title: "Silent-fall / no-recovery", status: "Launch wedge" },
      { title: "Rehab symmetry", status: "Launch wedge" },
      { title: "Mobility decline tracking", status: "Launch wedge" },
      { title: "Telemedicine-ready summaries", status: "Launch wedge" },
      { title: "Orthostatic / Exit-Car Guard", status: "Next" },
      { title: "Diabetic-foot, sports, KOA/PAD pilots", status: "Next" },
      { title: "Smart socks & smart-home synergy", status: "Later" },
    ],
    faqs: [
      {
        q: "What does SentrivaX actually detect?",
        a: "Candidate fall events, silent falls (no recovery), extended lie-time, rehab and gait asymmetry, and longer-term mobility decline, using a chest-worn device paired with left and right foot sensors.",
      },
      {
        q: "Why use both a chest sensor and footwear sensors instead of just one?",
        a: "Torso motion alone can trigger false positives. Footwear sensing corroborates actual loss of support, which lets the system confirm a real fall event rather than just unusual movement. This dual-sensing approach is the core of the patent architecture.",
      },
      {
        q: "How does it avoid false alarms when someone sits down quickly or lies down on purpose?",
        a: "Context-aware veto/confirm logic checks whether the person is in a standing-supported, seated-supported, or reclined-supported state before triggering an alert, distinguishing an intentional posture change from an actual fall.",
      },
      {
        q: "Is this a rehab tool, a fall-detection device, or both?",
        a: "Both, by design. The same sensing pipeline supports silent-fall detection and lie-time monitoring for at-risk individuals, plus rehab symmetry tracking for post-stroke or post-ortho patients.",
      },
      {
        q: "What will the first version of the product focus on?",
        a: "The launch wedge is silent-fall/no-recovery detection + rehab symmetry + mobility decline tracking + telemedicine-ready clinician summaries: the highest-priority lanes with the strongest near-term value.",
      },
    ],
    positioning: "Enterprise-capable architecture, narrow-MVP execution.",
    audiences: ["Older adults", "Post-acute patients", "Clinicians", "Caregivers"],
  },
  {
    slug: "shoreline",
    name: "Safe Virtual Shoreline",
    short: "Shoreline",
    badge: "Phase 1",
    category: "Haptic mobility assistance",
    oneLiner:
      "A haptic mobility-assistance layer for blind and low-vision users, active where the white cane's physical edge disappears.",
    headline: "AI glasses can see. Shoreline decides what is safe to feel.",
    why: "A white cane works well against a wall, curb, or edge. Open lobbies, wide sidewalks, and boundary-less spaces leave users without a tactile reference to follow.",
    what: "A cane-mounted haptic module, an iPhone app, and a Safety Arbiter that convert external guidance (voice, phone, later AI glasses) into bounded, advisory haptic cues. Never forced steering.",
    how: "When the physical shoreline is lost, the virtual shoreline activates. Local cane sensing corroborates or vetoes any external suggestion, and the system slows, stops, or re-anchors when uncertain.",
    quote: "AI glasses can see. SafeShoreline decides what is safe to feel.",
    featureHeading: "Phase 1 scope: every item is a must",
    features: [
      {
        title: "Physical cane grip / sleeve",
        priority: "MUST",
        why: "BLE with dual haptic channels: the core hardware demonstration.",
      },
      {
        title: "Six-cue haptic grammar",
        priority: "MUST",
        why: "Left, right, center, slow, stop, re-anchor: a minimal, learnable vocabulary.",
      },
      {
        title: "Reliable no-shoreline trigger",
        priority: "MUST",
        why: "Activates virtual mode deterministically.",
      },
      {
        title: "Local obstacle validation (ToF / ultrasonic)",
        priority: "MUST",
        why: "Lets the cane override bad external suggestions locally.",
      },
      {
        title: "Safety Arbiter",
        priority: "MUST",
        why: "TTL, confidence, source, and conflict checks: the core patent-relevant safety logic.",
      },
      {
        title: "Semantic Mobility Token",
        priority: "MUST",
        why: "A structured, versioned interface between perception and action.",
      },
      {
        title: "Structured + controlled voice input",
        priority: "MUST",
        why: "Human and assistant handoff without full AI dependency.",
      },
      {
        title: "Dashboard / event log",
        priority: "MUST",
        why: "Investor and safety evidence, with no raw video by default.",
      },
    ],
    steps: [
      {
        title: "Wall ends",
        body: "The user follows a wall; when it ends, state shifts to VIRTUAL_SHORELINE.",
      },
      {
        title: "Stay centered",
        body: "Bounded haptic cues keep the user centered.",
      },
      {
        title: "Receive guidance",
        body: "An external assistant token says \"entrance ahead-right\".",
      },
      {
        title: "Arbitrate",
        body: "The Safety Arbiter checks local ToF sensing. If the path is blocked, it suppresses the cue and issues STOP / RE_ANCHOR.",
      },
      {
        title: "Resume",
        body: "Once the obstacle clears and a fresh token arrives, SLOW + TARGET_RIGHT resumes.",
      },
      {
        title: "Exit safely",
        body: "When the token expires or the shoreline returns, the system exits virtual mode safely.",
      },
    ],
    moat: [
      "Core architecture: external perception is advisory only; local cane sensing has override authority.",
      "Non-negotiable design principles: no forced steering, freshness before direction, privacy by default, graceful degradation.",
      "Modular perception layer: in Phase 2, AI glasses replace only the PerceptionSource adapter. The Safety Arbiter, token schema, and haptic output stay unchanged.",
      "Practical moat: patent-relevant safety-arbitration logic + hardware/software co-design + a phased, gated 12-week execution plan (Gates A/B/C).",
    ],
    roadmapHeading: "Phased platform roadmap",
    roadmap: [
      {
        title: "Phase 1",
        status: "Now",
        body: "Phone + physical haptic cane + local safety arbitration + token/voice handoff.",
      },
      {
        title: "Phase 2",
        status: "Next",
        body: "AI-glasses perception adapter, with the architecture unchanged downstream.",
      },
      {
        title: "Roadmap",
        status: "Later",
        body: "Tip-feel actuation, privacy-zone mapping, everyday overlay, and advanced crowd, surface, and threat modules.",
      },
    ],
    faqs: [
      {
        q: "Does this replace the white cane?",
        a: "No. The white cane and the user's own judgment remain the primary reference at all times. SafeShoreline is a supplemental haptic layer that only activates when the cane loses a usable physical edge to follow.",
      },
      {
        q: "Can the AI or phone assistant control which direction I walk?",
        a: "No. External input (phone, voice assistant, or future AI glasses) is advisory only. Every suggestion is validated by the Safety Arbiter against local cane sensing before any haptic cue is issued, and local sensing always wins in a conflict.",
      },
      {
        q: "What happens if the phone loses connection or the AI's suggestion goes stale?",
        a: "The system fails safe. It will not continue an old directional cue; it moves to a hold, slow, stop, or re-anchor state instead of guessing.",
      },
      {
        q: "Does the haptic cane ever physically pull or steer my hand?",
        a: "No. All cues are bounded: perceptible nudges only, with no force or torque strong enough to override your voluntary motion. Forced steering is explicitly against the design principles.",
      },
      {
        q: "Will this use a camera or record video of where I walk?",
        a: "Not by default. The system is built privacy-first: no raw video, facial identity, or bystander data is captured or retained unless a future feature explicitly requires and enables it.",
      },
    ],
    positioning: "A repeatable demo, owned end to end by every workstream.",
    audiences: ["Blind users", "Low-vision users", "O&M specialists", "Accessibility partners"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
