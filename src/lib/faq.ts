export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "How long do repairs take?",
    answer:
      "It depends on the job and parts availability. Minor services are often same day; larger repairs may take longer. We give you a realistic timeline after inspection and update you if anything changes.",
  },
  {
    question: "Do you work on all makes and models?",
    answer:
      "Yes—we service most cars, light trucks, and SUVs, domestic and import. If you have something unusual, call with the year, make, and model and we will confirm.",
  },
  {
    question: "Do you offer estimates?",
    answer:
      "Yes. For most repairs we inspect first, then provide an estimate before work begins. If we find additional issues, we call you before moving forward.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Appointments are recommended so we can plan bay time and get you in faster. If you have an urgent concern, call—we will do our best to help.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We are located on Commerce Dr in Orlando and welcome customers from Orlando, Conway, and nearby neighborhoods. See our service area pages for more detail.",
  },
];

export const faqPreviewSlugs = [0, 1, 2, 3, 4] as const;
