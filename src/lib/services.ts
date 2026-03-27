export type ServiceDef = {
  slug: string;
  title: string;
  short: string;
  description: string;
  highlights: string[];
  metaTitle: string;
  metaDescription: string;
  icon: "oil" | "brake" | "engine" | "ac" | "battery" | "electric" | "steer" | "wrench";
};

export const services: ServiceDef[] = [
  {
    slug: "engine-repair",
    title: "Engine Repair",
    short: "Cooling, timing, leaks, and internal wear—diagnosed and repaired with care.",
    description:
      "Engine problems range from simple leaks to major internal failures. We verify root causes with testing—not guesswork—then explain your options clearly before any major work begins.",
    highlights: [
      "Overheating and cooling system diagnosis",
      "Timing belts/chains and related components",
      "Oil consumption and leak tracing",
    ],
    metaTitle: "Engine Repair Orlando | Vocks Auto Repair",
    metaDescription:
      "Trusted engine repair in Orlando. Honest diagnosis, quality parts, and clear estimates. Call Vocks Auto Repair today.",
    icon: "wrench",
  },
  {
    slug: "engine-diagnostics",
    title: "Diagnostics",
    short: "Check engine light, rough running, and performance issues solved methodically.",
    description:
      "Warning lights and drivability concerns deserve a careful process: retrieve codes, review live data, run pinpoint tests, and verify with a road test when needed—so you know what failed and why.",
    highlights: [
      "Scan tools and lab scopes when required",
      "Intermittent problems tracked with patience",
      "Estimates before major repairs",
    ],
    metaTitle: "Car Diagnostics & Check Engine Light Orlando | Vocks Auto Repair",
    metaDescription:
      "Expert engine diagnostics near Orlando and Conway. Clear answers and fair pricing from Vocks Auto Repair.",
    icon: "engine",
  },
  {
    slug: "oil-change",
    title: "Oil Changes",
    short: "The right oil and filter for your engine—plus a quick under-hood once-over.",
    description:
      "Consistent oil service protects internal components and keeps fuel economy where it should be. We use the correct spec for your vehicle and top off fluids as needed.",
    highlights: [
      "Conventional, synthetic, and high-mileage options",
      "Filter replacement with every service",
      "Fluid levels and belts checked",
    ],
    metaTitle: "Oil Change Orlando | Vocks Auto Repair",
    metaDescription:
      "Fast, professional oil change service in Orlando, FL. Quality filters and the right grade for your car. Schedule with Vocks Auto Repair.",
    icon: "oil",
  },
  {
    slug: "brake-repair",
    title: "Brake Repair",
    short: "Pads, rotors, hydraulics—and brakes that feel right when you need them.",
    description:
      "Stopping safely is non-negotiable. We measure components, identify noise or vibration causes, and complete repairs with a road test so you leave confident.",
    highlights: [
      "Pads, rotors, calipers, and fluid service",
      "Pulsation and noise diagnosis",
      "Post-repair verification",
    ],
    metaTitle: "Brake Repair Orlando | Mechanic Orlando | Vocks Auto Repair",
    metaDescription:
      "Brake repair in Orlando—pads, rotors, calipers, and more. Honest inspections and quality work. Call Vocks Auto Repair.",
    icon: "brake",
  },
  {
    slug: "ac-repair",
    title: "A/C Repair",
    short: "Recharge, leak detection, and climate repairs for Florida heat.",
    description:
      "Weak A/C in Orlando is miserable. We evaluate performance, locate leaks, and repair electrical and mechanical faults so your cabin cools reliably.",
    highlights: [
      "Performance testing",
      "Leak detection and recharge",
      "Compressor and control diagnosis",
    ],
    metaTitle: "A/C Repair Orlando | Auto Air Conditioning | Vocks Auto Repair",
    metaDescription:
      "A/C not cooling? Vocks Auto Repair diagnoses and repairs automotive climate control for Orlando and Conway drivers.",
    icon: "ac",
  },
  {
    slug: "battery-service",
    title: "Battery Service",
    short: "Testing, replacement, and charging system checks to prevent no-starts.",
    description:
      "Slow cranking and random dead batteries are often avoidable. We load-test batteries, inspect cables, and verify alternator output before you get stranded.",
    highlights: [
      "Battery test and installation",
      "Starter and charging checks",
      "Terminal cleaning and secure connections",
    ],
    metaTitle: "Car Battery Service Orlando | Vocks Auto Repair",
    metaDescription:
      "Battery testing and replacement in Orlando, FL. Vocks Auto Repair keeps your starting/charging system reliable.",
    icon: "battery",
  },
  {
    slug: "electrical-repair",
    title: "Electrical Repair",
    short: "Wiring, lighting, sensors, and electrical gremlins tracked down properly.",
    description:
      "Electrical faults take patience and sound testing. We trace circuits, repair connectors, and tackle lighting and accessory problems without unnecessary parts swaps.",
    highlights: [
      "Wiring repair and corrosion treatment",
      "Lighting and power accessory faults",
      "Communication and sensor issues",
    ],
    metaTitle: "Auto Electrical Repair Orlando | Vocks Auto Repair",
    metaDescription:
      "Electrical diagnosis and repair in Orlando. Vocks Auto Repair finds the real cause—honest recommendations every time.",
    icon: "electric",
  },
  {
    slug: "steering-suspension",
    title: "Suspension & Steering",
    short: "Clunks, wandering steering, and uneven tire wear addressed the right way.",
    description:
      "Worn shocks, bushings, ball joints, and steering components affect safety and tire life. We isolate the problem, replace what is needed, and recommend alignment when appropriate.",
    highlights: [
      "Shocks, struts, and springs",
      "Ball joints, tie rods, and bushings",
      "Alignment referrals after major work",
    ],
    metaTitle: "Suspension & Steering Repair Orlando | Vocks Auto Repair",
    metaDescription:
      "Suspension and steering repair for Orlando drivers. Straight tracking and a smooth ride from Vocks Auto Repair.",
    icon: "steer",
  },
];

export function getServiceBySlug(slug: string): ServiceDef | undefined {
  return services.find((s) => s.slug === slug);
}

export const featuredServiceSlugs = [
  "engine-repair",
  "engine-diagnostics",
  "oil-change",
  "brake-repair",
  "ac-repair",
  "battery-service",
  "electrical-repair",
  "steering-suspension",
] as const;
