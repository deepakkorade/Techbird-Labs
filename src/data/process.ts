export interface ProcessStepItem {
  stepNumber: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverable: string;
  isSdlc?: boolean;
  subPoints?: string[];
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: "01",
    title: "Understand Your Business",
    shortDesc: "We listen to your daily workflow, registers, and bottlenecks before writing a single line of code.",
    fullDesc:
      "We sit down with you—in person in Pune/PCMC or on a call—to understand how enquiries, billing, inventory, staff, and reports currently run in your business.",
    deliverable: "Workflow notes & pain-point map",
  },
  {
    stepNumber: "02",
    title: "Dedicated WhatsApp Group",
    shortDesc: "Direct communication with our team—no ticketing queues or waiting days for a reply.",
    fullDesc:
      "Right after kickoff, we create a dedicated WhatsApp group with you and the core Techbird Labs team so screenshots, questions, and approvals stay fast and transparent.",
    deliverable: "Direct daily communication channel",
  },
  {
    stepNumber: "03",
    title: "Initial Draft & Sample",
    shortDesc: "See an interactive screen draft or prototype before you commit to full build.",
    fullDesc:
      "Instead of asking you to imagine a finished product from text documents, we prepare an initial clickable draft or sample screen layout tailored to your workflow.",
    deliverable: "Clickable UI sample / prototype",
  },
  {
    stepNumber: "04",
    title: "Client Presentation",
    shortDesc: "We walk your team through the sample and gather practical feedback.",
    fullDesc:
      "We demonstrate the sample to you and the staff members who will use it every day—your accountant, supervisor, receptionist, or manager—so nothing feels awkward later.",
    deliverable: "Live walkthrough & team feedback",
  },
  {
    stepNumber: "05",
    title: "Requirement Refinement",
    shortDesc: "We adjust fields, reports, and approvals until the system feels natural.",
    fullDesc:
      "Every business has unique GST formats, register columns, or approval checks. We refine the draft based on your team's real-world inputs before locking development.",
    deliverable: "Refined screen & feature checklist",
  },
  {
    stepNumber: "06",
    title: "Finalize Scope & Plan",
    shortDesc: "Clear milestones, fixed timeline, and transparent deliverables with zero surprises.",
    fullDesc:
      "Once the prototype feels right, we lock the exact scope, module priority, milestone schedule, and transparent investment so everyone is aligned.",
    deliverable: "Signed-off scope & milestone plan",
  },
  {
    stepNumber: "07",
    title: "Software Development (SDLC)",
    shortDesc: "Structured engineering, clean databases, testing, and security checks.",
    fullDesc:
      "Our engineering team builds your solution following a disciplined Software Development Life Cycle—ensuring speed, reliable backups, clean permissions, and mobile responsiveness.",
    deliverable: "Production-ready tested software",
    isSdlc: true,
    subPoints: [
      "Database architecture & role-based access control",
      "Clean API & business logic implementation",
      "Responsive UI for desktop, tablet & mobile",
      "Integration with WhatsApp alerts, PDF receipts & Excel export",
      "Rigorous QA testing with real sample business data",
      "Security validation, backups & staging review",
    ],
  },
  {
    stepNumber: "08",
    title: "Go Live & Deployment",
    shortDesc: "Smooth launch on your domain or cloud server with zero disruption to daily work.",
    fullDesc:
      "We deploy the system to reliable cloud infrastructure, configure SSL, import your existing customer/item masters, and verify everything on launch day.",
    deliverable: "Live system & data migration",
  },
  {
    stepNumber: "09",
    title: "Training, Follow-ups & Support",
    shortDesc: "Hands-on staff training plus ongoing updates and responsive local support.",
    fullDesc:
      "We train your team step-by-step, share quick reference guides, follow up during your first billing/operations cycles, and remain available on WhatsApp as your business grows.",
    deliverable: "Staff training & ongoing AMC/support",
  },
];
