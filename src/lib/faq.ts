export type FaqItem = {
  question: string;
  answer: string;
};

/** Service-focused FAQs for the FAQ page, homepage preview, and FAQ JSON-LD. */
export const faqData: FaqItem[] = [
  {
    question: "How do I know if my brakes need to be replaced?",
    answer:
      "Common signs include squeaking, grinding, vibration when braking, or a longer stopping distance. If you notice any of these, it's best to have your brakes inspected as soon as possible to avoid further damage.",
  },
  {
    question: "How often should I get an oil change?",
    answer:
      "Most vehicles need an oil change every 3,000–5,000 miles, but newer vehicles may go longer. We can recommend the right interval based on your car and driving habits.",
  },
  {
    question: "What does it mean if my check engine light comes on?",
    answer:
      "A check engine light can signal anything from a minor issue to a serious engine problem. We perform full diagnostics to pinpoint the exact issue and recommend the correct repair.",
  },
  {
    question: "Why is my car making a grinding noise when braking?",
    answer:
      "Grinding usually means your brake pads are worn down completely, which can damage your rotors. This should be checked immediately to prevent more expensive repairs.",
  },
  {
    question: "How long does a diagnostic take?",
    answer:
      "Most diagnostics take 1–2 hours depending on the issue. We'll keep you updated and explain everything before any repairs are made.",
  },
  {
    question: "Why is my car overheating?",
    answer:
      "Overheating can be caused by low coolant, leaks, a faulty thermostat, or radiator issues. We can quickly diagnose the problem and prevent serious engine damage.",
  },
  {
    question: "Do you repair car air conditioning systems?",
    answer:
      "Yes, we handle A/C diagnostics, refrigerant recharges, leak detection, and full system repairs to keep your vehicle cool.",
  },
  {
    question: "Why is my A/C blowing warm air?",
    answer:
      "This could be due to low refrigerant, a leak, compressor failure, or electrical issues. We'll diagnose and fix the problem so your A/C works properly again.",
  },
  {
    question: "How do I know if my battery needs to be replaced?",
    answer:
      "Signs include slow engine cranking, dim lights, electrical issues, or needing jump starts. We can test your battery and replace it if needed.",
  },
  {
    question: "What causes a car not to start?",
    answer:
      "Common causes include a dead battery, faulty starter, alternator issues, or electrical problems. We can diagnose the exact cause and fix it quickly.",
  },
  {
    question: "Do you work on all makes and models?",
    answer: "Yes, we service most makes and models including cars, trucks, and SUVs.",
  },
  {
    question: "Do I need an appointment for service?",
    answer:
      "Appointments are recommended, but we may be able to accommodate walk-ins depending on availability. Call ahead to check.",
  },
  {
    question: "Do you provide estimates before repairs?",
    answer:
      "Yes, we provide clear and honest estimates before starting any work so you know exactly what to expect.",
  },
  {
    question: "Why is my steering wheel shaking?",
    answer:
      "This can be caused by unbalanced tires, worn suspension components, or brake issues. We can inspect and fix the problem.",
  },
  {
    question: "What are signs of suspension problems?",
    answer:
      "Common signs include a rough ride, clunking noises, uneven tire wear, or poor handling. We can inspect your suspension and recommend repairs.",
  },
  {
    question: "Why is my car pulling to one side?",
    answer:
      "This can be due to alignment issues, tire problems, or suspension wear. We can diagnose and correct it for safe driving.",
  },
  {
    question: "What are signs of a failing alternator?",
    answer:
      "Signs include dim lights, electrical issues, battery warning light, or difficulty starting. We can test and replace your alternator if needed.",
  },
  {
    question: "Why is my car idling rough?",
    answer:
      "Rough idling can be caused by dirty spark plugs, fuel system issues, or engine problems. We'll diagnose and fix the issue.",
  },
  {
    question: "How do I know if my brakes are worn out?",
    answer:
      "If you hear squeaking, feel vibration, or notice reduced stopping power, your brakes may need service.",
  },
  {
    question: "Do you handle electrical issues in vehicles?",
    answer:
      "Yes, we diagnose and repair a wide range of automotive electrical problems including wiring, sensors, and charging systems.",
  },
  {
    question: "Can you inspect my car before a long trip?",
    answer:
      "Yes, we offer pre-trip inspections to make sure your vehicle is safe and ready for the road.",
  },
  {
    question: "Do you offer fast turnaround times?",
    answer:
      "Yes, we aim to complete most repairs as quickly as possible without compromising quality.",
  },
  {
    question: "What should I do if my car feels unsafe to drive?",
    answer:
      "If your vehicle feels unsafe, it's best to stop driving and have it inspected immediately. Call us and we'll guide you on the next steps.",
  },
];

export const faqItems = faqData;

/** Homepage preview: brakes, oil, diagnostics, estimates, A/C — high-intent topics. */
export const faqPreviewSlugs = [0, 1, 4, 12, 6] as const;
