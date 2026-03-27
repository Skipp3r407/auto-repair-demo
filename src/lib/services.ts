export type ServiceDef = {
  slug: string;
  title: string;
  /** Card / grid teaser */
  short: string;
  /** Page lead (1–2 sentences) */
  intro: string;
  whatIncludes: string[];
  whyImportant: string;
  signs: string[];
  ctaLine: string;
  metaTitle: string;
  metaDescription: string;
  icon: "oil" | "brake" | "engine" | "ac" | "battery" | "electric" | "steer" | "wrench";
  /** Optional cross-links on detail pages */
  relatedSlugs?: string[];
};

export const services: ServiceDef[] = [
  {
    slug: "engine-repair",
    title: "Engine Repair",
    short: "Leaks, overheating, and internal wear—diagnosed honestly and repaired with care.",
    intro:
      "Your engine is the heart of your vehicle. When something feels off—leaks, rough running, or warning lights—catching it early can prevent costly damage and keep you safe on Orlando roads.",
    whatIncludes: [
      "Visual inspection and diagnostic road test when appropriate",
      "Cooling system and fluid leak diagnosis",
      "Timing belt or chain and related component checks",
      "Clear explanation of findings and repair options before major work",
    ],
    whyImportant:
      "Ignoring engine symptoms can lead to overheating, loss of power, or internal failure. We verify root causes with testing—not guesswork—so you fix what actually failed and avoid repeat repairs.",
    signs: [
      "Check engine light, reduced power, or rough running",
      "Knocking, tapping, or unusual engine noise",
      "Oil or coolant leaks, or burning smells",
      "Overheating or abnormal exhaust smoke",
    ],
    ctaLine:
      "For honest engine repair in Orlando with upfront estimates, call Vocks Auto Repair—we will walk you through every step.",
    metaTitle: "Engine Repair Orlando FL | Vocks Auto Repair",
    metaDescription:
      "Engine repair in Orlando—cooling, leaks, timing, and internal issues diagnosed and fixed right. Call Vocks Auto Repair at (407) 283-4273.",
    icon: "wrench",
    relatedSlugs: ["engine-diagnostics", "oil-change", "battery-service"],
  },
  {
    slug: "engine-diagnostics",
    title: "Engine Diagnostics",
    short: "Check engine light and drivability issues traced with scans, data, and real-world testing.",
    intro:
      "Modern vehicles rely on complex computer and sensor systems. Professional diagnostics help pinpoint problems quickly and accurately—so you are not paying for parts you do not need.",
    whatIncludes: [
      "Computerized system scan and code interpretation",
      "Check engine light and warning indicator analysis",
      "Sensor and subsystem testing with live data when needed",
      "Clear explanation of findings before any repair work",
    ],
    whyImportant:
      "Accurate diagnostics prevent unnecessary repairs and ensure the real issue is fixed the first time. That saves money and gets you back on the road with confidence.",
    signs: [
      "Check engine or other warning lights",
      "Poor performance, hesitation, or stalling",
      "Strange noises under the hood",
      "Reduced fuel efficiency",
    ],
    ctaLine:
      "Do not guess what is wrong—let Vocks Auto Repair diagnose it and get you a straight answer.",
    metaTitle: "Engine Diagnostics & Check Engine Light Orlando | Vocks Auto Repair",
    metaDescription:
      "Check engine light and engine diagnostics in Orlando, FL. Accurate testing and honest recommendations. Call (407) 283-4273.",
    icon: "engine",
    relatedSlugs: ["engine-repair", "electrical-repair", "oil-change"],
  },
  {
    slug: "oil-change",
    title: "Oil Changes",
    short: "The right oil and filter for your engine—plus fluid checks and a quick under-hood look.",
    intro:
      "Regular oil changes are one of the most important services for keeping your engine running smoothly and extending its lifespan—especially in Florida heat and stop-and-go traffic.",
    whatIncludes: [
      "Draining old engine oil",
      "Replacing with fresh, high-quality oil matched to your vehicle",
      "Installing a new oil filter",
      "Checking fluid levels",
      "Basic inspection of belts, hoses, and visible engine components",
    ],
    whyImportant:
      "Engine oil lubricates moving parts, reduces heat, and helps trap harmful debris. Skipping oil changes can lead to accelerated wear, overheating, and expensive repairs down the road.",
    signs: [
      "Dirty or dark oil on the dipstick",
      "Engine running louder than usual",
      "Oil change or maintenance reminder light on",
      "Noticeable drop in fuel efficiency",
    ],
    ctaLine:
      "Call Vocks Auto Repair today to schedule your oil change in Orlando and keep your engine protected.",
    metaTitle: "Oil Change Orlando FL | Vocks Auto Repair",
    metaDescription:
      "Professional oil changes in Orlando—correct oil spec, quality filter, fluid checks. Schedule with Vocks Auto Repair. Call (407) 283-4273.",
    icon: "oil",
    relatedSlugs: ["brake-repair", "engine-diagnostics", "battery-service"],
  },
  {
    slug: "brake-repair",
    title: "Brake Repair",
    short: "Pads, rotors, fluid, and full inspections—so your car stops the way it should.",
    intro:
      "Your braking system is critical for your safety. Regular brake inspections and repairs help ensure your vehicle can stop reliably when it matters most—on I-4, in rain, or around town.",
    whatIncludes: [
      "Brake pad inspection and replacement",
      "Rotor inspection or resurfacing when appropriate",
      "Brake fluid check and replacement as needed",
      "Full brake system inspection including hoses and hardware",
    ],
    whyImportant:
      "Worn brakes reduce stopping power and increase the risk of accidents. Addressing brake issues early helps prevent rotor damage and other costly repairs—and keeps you and your passengers safe.",
    signs: [
      "Squeaking or grinding noises when braking",
      "Vibration or pulsation in the pedal or steering wheel",
      "Longer stopping distance than usual",
      "Brake warning light on the dash",
    ],
    ctaLine:
      "If your brakes do not feel right, call Vocks Auto Repair in Orlando for a professional brake inspection.",
    metaTitle: "Brake Repair Orlando FL | Brake Shop | Vocks Auto Repair",
    metaDescription:
      "Brake repair in Orlando—pads, rotors, fluid, and honest inspections. Vocks Auto Repair. Call (407) 283-4273.",
    icon: "brake",
    relatedSlugs: ["steering-suspension", "oil-change", "engine-diagnostics"],
  },
  {
    slug: "ac-repair",
    title: "A/C Repair",
    short: "Performance checks, leak detection, and repairs to keep your cabin cool in Florida heat.",
    intro:
      "A properly working A/C system is essential for comfort—and for defogging your windshield when humidity spikes. In Central Florida, a weak A/C is more than an inconvenience.",
    whatIncludes: [
      "System performance and pressure testing",
      "Refrigerant recharge when appropriate",
      "Leak detection and repair",
      "Compressor and electrical control inspection",
    ],
    whyImportant:
      "A failing A/C can mean discomfort, poor visibility from a fogged windshield, and sometimes bigger system damage if leaks or compressor issues go unaddressed.",
    signs: [
      "Warm or lukewarm air from the vents",
      "Weak airflow from the cabin vents",
      "Musty or unusual smells when A/C runs",
      "Clicking, rattling, or other unusual noises",
    ],
    ctaLine:
      "Stay cool—schedule your automotive A/C service with Vocks Auto Repair in Orlando today.",
    metaTitle: "A/C Repair Orlando FL | Car Air Conditioning | Vocks Auto Repair",
    metaDescription:
      "Car A/C repair in Orlando—recharge, leak detection, compressor and electrical diagnosis. Vocks Auto Repair. Call (407) 283-4273.",
    icon: "ac",
    relatedSlugs: ["electrical-repair", "battery-service", "engine-diagnostics"],
  },
  {
    slug: "battery-service",
    title: "Battery Service",
    short: "Testing, replacement, and charging-system checks to prevent surprise no-starts.",
    intro:
      "Your vehicle's battery powers everything from starting the engine to running electronics. In hot climates, batteries work harder—regular testing helps you avoid being stranded.",
    whatIncludes: [
      "Battery load testing and health check",
      "Battery replacement with the correct group size for your vehicle",
      "Terminal cleaning and cable inspection",
      "Charging system (alternator) inspection",
    ],
    whyImportant:
      "A weak battery can leave you stranded without warning. Catching a failing battery or charging issue early keeps starts reliable and protects sensitive electronics.",
    signs: [
      "Slow engine crank or delayed start",
      "Dim headlights or interior lights",
      "Electrical accessories acting erratically",
      "Frequent need for jump starts",
    ],
    ctaLine:
      "Get your battery and charging system tested at Vocks Auto Repair—avoid unexpected breakdowns.",
    metaTitle: "Car Battery Service Orlando FL | Vocks Auto Repair",
    metaDescription:
      "Battery testing and replacement in Orlando, FL. Alternator and charging checks. Vocks Auto Repair. Call (407) 283-4273.",
    icon: "battery",
    relatedSlugs: ["electrical-repair", "engine-diagnostics", "oil-change"],
  },
  {
    slug: "electrical-repair",
    title: "Electrical Repair",
    short: "Wiring, sensors, lighting, and charging gremlins tracked down with methodical testing.",
    intro:
      "Modern vehicles depend heavily on electrical systems for performance, safety features, and comfort. When something electrical fails, you need patient diagnosis—not random parts replacement.",
    whatIncludes: [
      "Wiring and connector inspection",
      "Sensor and module communication testing",
      "Electrical system load and circuit testing",
      "Repair or replacement of faulty components as needed",
    ],
    whyImportant:
      "Electrical problems can affect engine performance, safety systems, lighting, and overall reliability. Fixing the root cause restores proper operation and prevents comebacks.",
    signs: [
      "Dashboard warning lights",
      "Malfunctioning power accessories or lights",
      "Intermittent starting or no-start conditions",
      "Flickering or dim lighting",
    ],
    ctaLine:
      "Let Vocks Auto Repair diagnose and fix your vehicle's electrical issues quickly and correctly.",
    metaTitle: "Auto Electrical Repair Orlando FL | Vocks Auto Repair",
    metaDescription:
      "Automotive electrical repair in Orlando—wiring, sensors, charging, lighting. Vocks Auto Repair. Call (407) 283-4273.",
    icon: "electric",
    relatedSlugs: ["battery-service", "engine-diagnostics", "ac-repair"],
  },
  {
    slug: "steering-suspension",
    title: "Suspension & Steering",
    short: "Shocks, struts, steering components, and alignment-related concerns handled the right way.",
    intro:
      "Your suspension and steering systems provide stability, comfort, and control. Worn parts affect handling, tire life, and safety—especially on rough roads and highway merges.",
    whatIncludes: [
      "Shock and strut inspection and replacement",
      "Steering linkage and component checks",
      "Suspension bushing, ball joint, and tie rod evaluation",
      "Alignment assessment and referral when needed after repairs",
    ],
    whyImportant:
      "Worn suspension and steering parts can cause poor handling, uneven tire wear, and unsafe driving conditions. Addressing them restores control and protects your tire investment.",
    signs: [
      "Rough ride or excessive bouncing",
      "Vehicle pulling to one side",
      "Clunking or knocking over bumps",
      "Uneven or rapid tire wear",
    ],
    ctaLine:
      "Improve ride quality and control—schedule a suspension and steering check with Vocks Auto Repair.",
    metaTitle: "Suspension & Steering Repair Orlando FL | Vocks Auto Repair",
    metaDescription:
      "Suspension and steering repair in Orlando—shocks, struts, ball joints, tie rods, and more. Vocks Auto Repair. Call (407) 283-4273.",
    icon: "steer",
    relatedSlugs: ["brake-repair", "oil-change", "engine-diagnostics"],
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
