// Two things a prospect needs before they'll inquire, neither of which the
// services list answers: what working together actually looks like, and what
// happens when ATG touches their systems.
//
// These are commitments, not marketing. Every item below is something a
// one-person firm can genuinely honor — don't add anything here (insurance,
// certifications, compliance attestations) that isn't actually true.

export interface LifecycleStage {
  name: string;
  detail: string;
  note?: string;
}

export const lifecycleStages: LifecycleStage[] = [
  {
    name: "Discovery call",
    detail: "A conversation about what's slowing the operation down and whether we're a fit.",
    note: "30–45 minutes",
  },
  {
    name: "Assessment or scoping",
    detail: "Understand how the operation actually runs today, and what the goal is.",
  },
  {
    name: "Project plan",
    detail: "Timeline, deliverables, and who's responsible for what — agreed before work starts.",
  },
  {
    name: "Implementation",
    detail: "Build, test, and document, with your team involved rather than surprised at the end.",
  },
  {
    name: "Support & optimization",
    detail: "Make sure it's actually being used, and adjust it as the operation changes.",
  },
];

export interface AccessPractice {
  label: string;
  detail: string;
}

export const accessPractices: AccessPractice[] = [
  {
    label: "NDA available on request",
    detail: "Send yours, or we'll provide one before any systems conversation starts.",
  },
  {
    label: "Least-privilege access",
    detail: "We ask for the narrowest access that lets the work get done — never blanket admin by default.",
  },
  {
    label: "Your policies come first",
    detail: "If your IT team has rules about access, vendors, or data handling, we work inside them.",
  },
  {
    label: "Credentials stay separated",
    detail: "Nothing is shared or reused between systems, and we never ask for a personal login.",
  },
  {
    label: "Access removed when work ends",
    detail: "When a project closes, our access closes with it. You can confirm it.",
  },
];
