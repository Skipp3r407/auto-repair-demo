import type { ChatbotFaqItem } from "@/lib/chatbot-types";

/** 100 local FAQ entries for the Vocks Auto Assistant (keyword + quick-reply matching). */
export const chatbotFaqItems: ChatbotFaqItem[] = [
  {
    id: "q1",
    category: "services",
    question: "What services do you offer?",
    answer:
      "We provide full-service auto repair and maintenance: diagnostics, engine repair, oil changes, brakes, A/C, batteries, electrical, suspension and steering, and more. Browse our Services page or call (407) 283-4273 to discuss your vehicle.",
    keywords: ["services", "offer", "what do you do", "repairs", "maintenance"],
    ctaType: "call",
  },
  {
    id: "q2",
    category: "vehicleTypes",
    question: "Do you work on all makes and models?",
    answer:
      "Yes. We work on foreign and domestic cars, trucks, and SUVs—daily drivers and work vehicles. If you are unsure, call us with your year, make, and model.",
    keywords: ["makes", "models", "all cars", "foreign", "domestic", "trucks", "suv"],
  },
  {
    id: "q3",
    category: "location",
    question: "Where are you located?",
    answer:
      "We are at 5660 Commerce Dr Suite 4, Orlando, FL 32839. Tap Contact on the site for a map link, or call (407) 283-4273 for directions.",
    keywords: ["located", "location", "address", "where are you", "commerce dr"],
    ctaType: "call",
  },
  {
    id: "q4",
    category: "location",
    question: "What areas do you serve?",
    answer:
      "We serve Orlando, Conway, and nearby Central Florida neighborhoods. Local drivers count on us for honest estimates and quality work—see Service Areas on the site.",
    keywords: ["areas", "serve", "orlando", "conway", "service area", "near me"],
  },
  {
    id: "q5",
    category: "contact",
    question: "What is your phone number?",
    answer:
      "Call Vocks Auto Repair at (407) 283-4273. We are happy to answer questions and help you book service.",
    keywords: ["phone", "number", "call", "reach you", "telephone"],
    ctaType: "call",
  },
  {
    id: "q6",
    category: "contact",
    question: "How can I contact you?",
    answer:
      "Phone: (407) 283-4273. Email: vocksautorepair@gmail.com. You can also use the contact form on our website for questions or appointment requests.",
    keywords: ["contact", "email", "reach", "message", "get in touch"],
    ctaType: "contact",
  },
  {
    id: "q7",
    category: "appointments",
    question: "Do you accept walk-ins?",
    answer:
      "Walk-ins are welcome when we have capacity, but calling ahead helps us serve you faster and reserve the right bay. For busy days, an appointment is best.",
    keywords: ["walk in", "walk-in", "drop in", "without appointment"],
  },
  {
    id: "q8",
    category: "appointments",
    question: "Do I need an appointment?",
    answer:
      "An appointment is not always required but is recommended—especially for diagnostics and larger jobs—so we can plan time and get you in sooner.",
    keywords: ["appointment", "need to book", "schedule ahead", "reserve"],
    ctaType: "schedule",
  },
  {
    id: "q9",
    category: "appointments",
    question: "How do I schedule service?",
    answer:
      "Call (407) 283-4273 or use the Schedule / Contact options on our website. Tell us your vehicle and concern—we will find the soonest opening.",
    keywords: ["schedule", "book", "set up", "make appointment"],
    ctaType: "schedule",
  },
  {
    id: "q10",
    category: "pricing",
    question: "Do you provide estimates?",
    answer:
      "Yes. We provide clear written estimates before major work begins. You approve repairs—we do not proceed without your go-ahead.",
    keywords: ["estimates", "quote", "pricing", "how much", "cost estimate"],
    ctaType: "call",
  },
  {
    id: "q11",
    category: "pricing",
    question: "Are estimates free?",
    answer:
      "Basic estimates for common services are often straightforward over the phone. Diagnostics may involve a fee that we explain up front—ask when you call.",
    keywords: ["free estimate", "estimate cost", "charge for quote"],
    ctaType: "call",
  },
  {
    id: "q12",
    category: "diagnostics",
    question: "How long does a diagnostic take?",
    answer:
      "Simple scans may take a short visit; deeper drivability or intermittent issues can take longer. We will give you a realistic timeframe after we hear the symptoms.",
    keywords: ["diagnostic", "how long", "diagnosis time", "scan"],
  },
  {
    id: "q13",
    category: "oil",
    question: "How long does an oil change take?",
    answer:
      "Most oil changes are completed in under an hour, depending on vehicle and shop load. Call ahead if you are on a tight schedule.",
    keywords: ["oil change", "how long", "quick lube", "time"],
    ctaType: "call",
  },
  {
    id: "q14",
    category: "brakes",
    question: "How long do brake repairs take?",
    answer:
      "Pad and rotor jobs are often same-day. Larger brake jobs vary by parts and rust. We will quote time with your estimate.",
    keywords: ["brake repair", "how long", "brakes take"],
  },
  {
    id: "q15",
    category: "timing",
    question: "How long do most repairs take?",
    answer:
      "It depends on the job—oil service is quick; engine or electrical work can take longer. We communicate timing when you approve the work.",
    keywords: ["how long", "turnaround", "repair time", "same day"],
  },
  {
    id: "q16",
    category: "timing",
    question: "Do you offer same-day service?",
    answer:
      "We offer same-day service when parts and time allow. Call early for the best chance at same-day oil changes, brakes, and light repairs.",
    keywords: ["same day", "today", "quick service", "fast"],
    ctaType: "call",
  },
  {
    id: "q17",
    category: "diagnostics",
    question: "What should I do if my check engine light is on?",
    answer:
      "A solid light means get it diagnosed soon; a flashing light can signal serious misfire—reduce driving and call (407) 283-4273. We scan, test, and explain what is needed.",
    keywords: ["check engine", "cel", "warning light", "engine light"],
    ctaType: "call",
  },
  {
    id: "q18",
    category: "diagnostics",
    question: "Can you diagnose engine problems?",
    answer:
      "Yes. We use professional scan tools and hands-on testing to find the root cause—not just the symptom—before recommending repairs.",
    keywords: ["diagnose engine", "engine problem", "diagnostics"],
  },
  {
    id: "q19",
    category: "brakes",
    question: "Do you handle brake repair?",
    answer:
      "Absolutely—pads, rotors, calipers, fluid, lines, and noise or vibration diagnosis. We road-test to verify a proper brake feel.",
    keywords: ["brake repair", "brakes", "stop", "stopping"],
  },
  {
    id: "q20",
    category: "brakes",
    question: "Do you replace brake pads and rotors?",
    answer:
      "Yes. We measure wear, inspect calipers and hardware, and replace what is needed so your brakes are safe and quiet.",
    keywords: ["pads", "rotors", "replace brakes"],
  },
  {
    id: "q21",
    category: "ac",
    question: "Do you service air conditioning systems?",
    answer:
      "Yes—performance checks, leak detection, compressor and control issues, and recharge when appropriate for your vehicle.",
    keywords: ["air conditioning", "ac service", "climate", "cooling"],
  },
  {
    id: "q22",
    category: "ac",
    question: "Can you recharge my car A/C?",
    answer:
      "We can evaluate performance first. If the system is low, we find leaks before simply recharging—so you are not wasting refrigerant.",
    keywords: ["recharge", "ac recharge", "freon", "134a"],
  },
  {
    id: "q23",
    category: "ac",
    question: "Do you work on heating issues too?",
    answer:
      "Yes. Heater cores, blend doors, coolant-related heat issues, and controls—we diagnose whether the problem is HVAC or engine cooling.",
    keywords: ["heat", "heater", "no heat", "defrost"],
  },
  {
    id: "q24",
    category: "batteries",
    question: "Do you replace batteries?",
    answer:
      "Yes. We test batteries, replace with the correct group size, and check charging system health so you do not get stranded.",
    keywords: ["battery", "replace battery", "new battery"],
  },
  {
    id: "q25",
    category: "batteries",
    question: "Can you test my battery?",
    answer:
      "Yes—load testing and charging system checks help tell if the battery, alternator, or cables are the issue.",
    keywords: ["test battery", "battery test", "weak battery"],
  },
  {
    id: "q26",
    category: "electrical",
    question: "Do you handle alternator issues?",
    answer:
      "Yes. Dim lights, battery warnings, or odd voltage readings often trace to alternator or wiring—we test before replacing parts.",
    keywords: ["alternator", "charging", "battery light"],
  },
  {
    id: "q27",
    category: "electrical",
    question: "Do you repair starters?",
    answer:
      "Yes. Slow cranking, click-no-crank, or intermittent starts—we test the starter, battery, and related circuits.",
    keywords: ["starter", "won't crank", "clicking"],
  },
  {
    id: "q28",
    category: "suspension",
    question: "Do you do suspension repair?",
    answer:
      "Shocks, struts, springs, control arms, bushings, and related hardware—we isolate clunks and uneven tire wear.",
    keywords: ["suspension", "struts", "shocks", "clunk"],
  },
  {
    id: "q29",
    category: "suspension",
    question: "Do you work on steering issues?",
    answer:
      "Yes—wandering, hard steering, noise over bumps, and tie rod or rack concerns. Alignments may be recommended after major steering work.",
    keywords: ["steering", "pulling", "wandering", "hard to steer"],
  },
  {
    id: "q30",
    category: "electrical",
    question: "Can you repair electrical problems?",
    answer:
      "Yes. Wiring faults, lighting, sensors, parasitic drains, and module communication—we troubleshoot methodically.",
    keywords: ["electrical", "wiring", "short", "sensor"],
  },
  {
    id: "q31",
    category: "electrical",
    question: "Do you fix wiring issues?",
    answer:
      "Yes. Corrosion, rodent damage, connector failures, and harness repairs—we find the fault instead of guessing.",
    keywords: ["wiring", "harness", "corrosion", "connector"],
  },
  {
    id: "q32",
    category: "diagnostics",
    question: "Can you diagnose strange noises?",
    answer:
      "Yes. Squeaks, knocks, grinding, and hums—we road-test and inspect to tie noise to the failing component.",
    keywords: ["noise", "sound", "squeak", "grind", "knock"],
  },
  {
    id: "q33",
    category: "general",
    question: "Can you inspect my car before a trip?",
    answer:
      "Yes. A pre-trip check can cover tires, brakes, fluids, belts, and battery—peace of mind before a long drive.",
    keywords: ["trip", "road trip", "inspect before", "travel"],
    ctaType: "schedule",
  },
  {
    id: "q34",
    category: "engine",
    question: "Do you do engine repair?",
    answer:
      "Yes—from leaks and cooling issues to internal repairs when needed. We verify failures with testing and explain options clearly.",
    keywords: ["engine repair", "motor", "internal engine"],
  },
  {
    id: "q35",
    category: "engine",
    question: "Can you help with overheating problems?",
    answer:
      "Yes. Thermostats, water pumps, fans, coolant leaks, and head gasket concerns—we pressure-test and verify before major work.",
    keywords: ["overheat", "overheating", "hot", "coolant"],
  },
  {
    id: "q36",
    category: "engine",
    question: "Do you repair coolant leaks?",
    answer:
      "Yes. Hoses, radiators, water pumps, reservoirs, and gaskets—we locate the leak and fix what actually failed.",
    keywords: ["coolant leak", "antifreeze", "leaking coolant"],
  },
  {
    id: "q37",
    category: "engine",
    question: "Do you fix oil leaks?",
    answer:
      "Yes. Valve covers, oil pans, seals, and turbo lines—we clean, trace, and repair so you are not chasing the same leak twice.",
    keywords: ["oil leak", "leaking oil", "drip"],
  },
  {
    id: "q38",
    category: "general",
    question: "Can you replace belts and hoses?",
    answer:
      "Yes. Serpentine belts, timing belts or chains (per manufacturer), and coolant hoses—done with correct parts and torque.",
    keywords: ["belts", "hoses", "serpentine", "timing belt"],
  },
  {
    id: "q39",
    category: "general",
    question: "Do you perform tune-ups?",
    answer:
      "Yes—spark plugs, filters, and inspections per your vehicle schedule. Modern “tune-ups” vary by engine; we recommend what yours actually needs.",
    keywords: ["tune up", "tune-up", "maintenance package"],
  },
  {
    id: "q40",
    category: "engine",
    question: "Can you replace spark plugs?",
    answer:
      "Yes. We use the correct type and gap for your engine—important for turbo and direct-injection vehicles.",
    keywords: ["spark plugs", "plugs", "misfire"],
  },
  {
    id: "q41",
    category: "services",
    question: "Do you service transmissions?",
    answer:
      "We handle fluid services and many drivability concerns. Major internal transmission work may require a specialist—we will advise honestly.",
    keywords: ["transmission", "trans", "gear", "shifting"],
  },
  {
    id: "q42",
    category: "services",
    question: "Do you repair transmission issues?",
    answer:
      "We diagnose shifting problems, fluid issues, and external leaks. For major rebuilds we discuss the best path for your budget and timeline.",
    keywords: ["transmission repair", "slipping", "won't shift"],
  },
  {
    id: "q43",
    category: "diagnostics",
    question: "Do you work on drivability issues?",
    answer:
      "Yes—rough idle, hesitation, stalling, and poor acceleration. We combine scans with testing to find the real cause.",
    keywords: ["drivability", "runs rough", "hesitation"],
  },
  {
    id: "q44",
    category: "suspension",
    question: "My car is shaking. Can you check it?",
    answer:
      "Yes. Shakes can be tires, balance, bent wheels, brakes, or suspension—we narrow it down with a road test and inspection.",
    keywords: ["shaking", "vibration", "shake", "wheel balance"],
  },
  {
    id: "q45",
    category: "suspension",
    question: "My car pulls to one side. Can you inspect it?",
    answer:
      "Yes—alignment, tire pressure, worn steering or suspension parts, and brake drag can all cause a pull. We inspect and recommend fixes.",
    keywords: ["pulls", "pulling", "alignment", "steers left"],
  },
  {
    id: "q46",
    category: "brakes",
    question: "My brakes are squeaking. What should I do?",
    answer:
      "Squeaks can be wear indicators, dust, or glazed pads. Have brakes inspected—waiting too long risks rotor damage. Call (407) 283-4273.",
    keywords: ["squeak", "squealing", "brake noise"],
    ctaType: "call",
  },
  {
    id: "q47",
    category: "general",
    question: "My car won't start. Can you help?",
    answer:
      "Yes. No-start can be battery, starter, fuel, or immobilizer—we test systematically. If it is unsafe where you are, consider roadside first.",
    keywords: ["won't start", "no start", "dead", "crank"],
    ctaType: "call",
  },
  {
    id: "q48",
    category: "batteries",
    question: "My battery keeps dying. What could be wrong?",
    answer:
      "Weak battery, bad alternator, parasitic drain, or loose cables—we test charging and draw so you replace the right part once.",
    keywords: ["battery dying", "dead battery", "drain", "parasitic"],
  },
  {
    id: "q49",
    category: "ac",
    question: "My A/C is blowing warm air. Can you check it?",
    answer:
      "Yes. We check pressures, leaks, compressor operation, and controls—Florida heat is tough; we want your cabin cool again.",
    keywords: ["warm air", "ac not cold", "blowing hot"],
    ctaType: "call",
  },
  {
    id: "q50",
    category: "engine",
    question: "Why is my car overheating?",
    answer:
      "Low coolant, stuck thermostat, failed water pump, fan issues, or head gasket—do not ignore it. Pull over safely if temperature is high and call us.",
    keywords: ["why overheating", "temperature", "coolant temp"],
  },
  {
    id: "q51",
    category: "diagnostics",
    question: "Why is my check engine light flashing?",
    answer:
      "A flashing light usually means a severe misfire that can damage the catalytic converter. Reduce driving and get diagnostics soon.",
    keywords: ["flashing", "blinking", "misfire", "flash"],
  },
  {
    id: "q52",
    category: "pricing",
    question: "Do you offer honest pricing?",
    answer:
      "Yes—our reputation is built on clear estimates, fair labor, and quality parts. No surprise charges at pickup for work you did not approve.",
    keywords: ["honest", "fair price", "trust", "ripoff"],
  },
  {
    id: "q53",
    category: "general",
    question: "Will you explain the repairs before starting?",
    answer:
      "Always. We show what we found, what is urgent vs what can wait, and what it costs—then you decide how to proceed.",
    keywords: ["explain", "communication", "understand", "before you start"],
  },
  {
    id: "q54",
    category: "general",
    question: "Do you use quality parts?",
    answer:
      "Yes—we use parts that match your vehicle and how you drive. We will discuss options when there is a choice.",
    keywords: ["parts", "oem", "quality parts", "aftermarket"],
  },
  {
    id: "q55",
    category: "pricing",
    question: "Can I call for a quote?",
    answer:
      "Yes. Call (407) 283-4273 with your VIN or year/make/model and what you need—ballpark quotes are easier for common services.",
    keywords: ["quote", "call for price", "how much cost"],
    ctaType: "call",
  },
  {
    id: "q56",
    category: "contact",
    question: "Can I email you for service?",
    answer:
      "Yes—email vocksautorepair@gmail.com. Include phone, vehicle info, and what you are experiencing; we will follow up.",
    keywords: ["email", "write", "message"],
    ctaType: "contact",
  },
  {
    id: "q57",
    category: "contact",
    question: "What should I include when contacting you?",
    answer:
      "Year, make, model, mileage, symptoms, and any warning lights. Photos of leaks help. The more detail, the faster we help.",
    keywords: ["what to include", "information", "details"],
  },
  {
    id: "q58",
    category: "vehicleTypes",
    question: "Do you work on daily drivers?",
    answer:
      "Yes—that is most of what we do. Commuters, family cars, and work vehicles all get the same careful service.",
    keywords: ["daily driver", "commuter", "everyday"],
  },
  {
    id: "q59",
    category: "vehicleTypes",
    question: "Do you work on older vehicles?",
    answer:
      "Yes—within reason. Very old or rare cars may need specialty parts; we will tell you upfront if something is outside our wheelhouse.",
    keywords: ["older", "classic", "high mileage", "old car"],
  },
  {
    id: "q60",
    category: "vehicleTypes",
    question: "Do you work on trucks and SUVs?",
    answer:
      "Yes—light trucks and SUVs are welcome. Heavy commercial trucks may need a fleet shop; ask with your vehicle details.",
    keywords: ["truck", "suv", "pickup", "van"],
  },
  {
    id: "q61",
    category: "general",
    question: "Do you inspect fluid leaks?",
    answer:
      "Yes. Oil, coolant, transmission, brake, and power steering—we trace the source and fix the failed seal or component.",
    keywords: ["fluid leak", "puddle", "leak under car"],
  },
  {
    id: "q62",
    category: "suspension",
    question: "Can you inspect suspension noises?",
    answer:
      "Yes. Clunks over bumps often mean worn bushings, ball joints, or stabilizer links—we isolate the noise under load.",
    keywords: ["suspension noise", "clunk", "rattle"],
  },
  {
    id: "q63",
    category: "batteries",
    question: "Do you repair battery cables or terminals?",
    answer:
      "Yes. Corroded or loose terminals cause no-starts and odd electrical behavior—we clean, repair, or replace as needed.",
    keywords: ["cables", "terminals", "corrosion", "battery terminal"],
  },
  {
    id: "q64",
    category: "electrical",
    question: "Do you check charging systems?",
    answer:
      "Yes—alternator output, belt tension, and battery load tests together tell the full charging story.",
    keywords: ["charging system", "alternator test", "voltage"],
  },
  {
    id: "q65",
    category: "general",
    question: "Can you replace filters?",
    answer:
      "Yes—engine air, cabin, fuel where applicable, and oil filters with every oil service. We recommend what your manufacturer calls for.",
    keywords: ["filters", "air filter", "cabin filter"],
  },
  {
    id: "q66",
    category: "general",
    question: "Do you do preventative maintenance?",
    answer:
      "Yes—fluid exchanges, filters, belts, and inspections help avoid breakdowns. Ask for a maintenance plan for your mileage.",
    keywords: ["preventative", "preventive", "maintenance plan"],
  },
  {
    id: "q67",
    category: "general",
    question: "Why is routine maintenance important?",
    answer:
      "It extends vehicle life, keeps warranties valid where applicable, and catches small problems before they become expensive failures.",
    keywords: ["why maintenance", "routine", "oil interval"],
  },
  {
    id: "q68",
    category: "brakes",
    question: "Can you inspect my brakes if I'm unsure?",
    answer:
      "Yes. We measure pads and rotors, check fluid, and road-test—then explain what is safe to defer vs what needs attention now.",
    keywords: ["inspect brakes", "brake check", "unsure"],
  },
  {
    id: "q69",
    category: "diagnostics",
    question: "What happens during a diagnostic?",
    answer:
      "We review symptoms, scan for codes, perform visual and functional tests, and narrow causes with data—not guesswork.",
    keywords: ["what is diagnostic", "diagnostic process", "what do you do"],
  },
  {
    id: "q70",
    category: "brakes",
    question: "How do I know if I need brake service?",
    answer:
      "Squealing, grinding, long pedal travel, pulling, or a brake warning light are common signs. When in doubt, have them measured.",
    keywords: ["need brakes", "when to replace", "brake service"],
  },
  {
    id: "q71",
    category: "batteries",
    question: "What are signs my battery is bad?",
    answer:
      "Slow cranking, dim lights, frequent jump-starts, or a battery past 3–5 years. We load-test to confirm.",
    keywords: ["bad battery", "signs battery", "weak start"],
  },
  {
    id: "q72",
    category: "electrical",
    question: "What are signs my alternator is failing?",
    answer:
      "Dim lights at idle, battery warning light, dead battery after driving, or burning smell from the belt area—test before replacing.",
    keywords: ["alternator failing", "bad alternator", "charging"],
  },
  {
    id: "q73",
    category: "electrical",
    question: "What are signs my starter is failing?",
    answer:
      "Single click, grinding noise, or intermittent no-crank when the battery tests good—may be starter or ignition switch.",
    keywords: ["starter failing", "click", "no crank"],
  },
  {
    id: "q74",
    category: "suspension",
    question: "What causes steering vibration?",
    answer:
      "Often wheel balance, bent wheels, worn suspension, or brake pulsation. Speed and braking behavior help narrow it down.",
    keywords: ["steering vibration", "wheel shake", "vibration"],
  },
  {
    id: "q75",
    category: "brakes",
    question: "What causes uneven braking?",
    answer:
      "Stuck calipers, contaminated pads, worn suspension, or tire issues. Pulling under braking needs prompt inspection.",
    keywords: ["uneven braking", "pull when braking", "caliper"],
  },
  {
    id: "q76",
    category: "engine",
    question: "What causes poor fuel mileage?",
    answer:
      "Underinflated tires, dirty filters, bad sensors, dragging brakes, or engine misfires—we look for the easy wins first.",
    keywords: ["mpg", "fuel mileage", "gas mileage", "economy"],
  },
  {
    id: "q77",
    category: "engine",
    question: "Why is my engine misfiring?",
    answer:
      "Coils, plugs, injectors, compression, or vacuum leaks—misfires need diagnosis. A flashing check engine light means address it soon.",
    keywords: ["misfire", "misfiring", "rough idle"],
  },
  {
    id: "q78",
    category: "engine",
    question: "Why does my car idle rough?",
    answer:
      "Vacuum leaks, dirty throttle, failing mounts, or misfires—we scan and test to find whether it is air, fuel, or spark related.",
    keywords: ["rough idle", "idle rough", "shaking idle"],
  },
  {
    id: "q79",
    category: "engine",
    question: "Why is my car stalling?",
    answer:
      "Fuel pressure, sensors, ignition, or transmission torque converter issues can stall a car—symptoms and codes guide the next step.",
    keywords: ["stalling", "stalls", "dies at stop"],
  },
  {
    id: "q80",
    category: "suspension",
    question: "Why does my suspension feel loose?",
    answer:
      "Worn bushings, ball joints, or tie rods add play. Loose steering is a safety issue—have it inspected.",
    keywords: ["loose suspension", "sloppy", "play in steering"],
  },
  {
    id: "q81",
    category: "suspension",
    question: "Why is my steering wheel hard to turn?",
    answer:
      "Low power steering fluid, failed pump, bad rack, or electronic steering faults—we diagnose before replacing major units.",
    keywords: ["hard to turn", "stiff steering", "power steering"],
  },
  {
    id: "q82",
    category: "diagnostics",
    question: "Can you check dashboard warning lights?",
    answer:
      "Yes—ABS, traction, airbag, TPMS, and more. Each system needs the right scan tool and interpretation—we explain what matters now.",
    keywords: ["dashboard", "warning lights", "abs light", "tpms"],
  },
  {
    id: "q83",
    category: "location",
    question: "Do you service Orlando customers?",
    answer:
      "Yes. We are based in Orlando on Commerce Dr and welcome drivers from across the city.",
    keywords: ["orlando", "orlando customers", "in orlando"],
  },
  {
    id: "q84",
    category: "location",
    question: "Do you service Conway customers?",
    answer:
      "Yes—Conway and nearby neighborhoods are a short drive to our shop. Call for the soonest opening.",
    keywords: ["conway", "conway fl", "near conway"],
  },
  {
    id: "q85",
    category: "general",
    question: "Are you a local shop?",
    answer:
      "Yes—Vocks Auto Repair is a local Orlando shop focused on honest work and repeat customers, not corporate upsells.",
    keywords: ["local", "neighborhood", "independent"],
  },
  {
    id: "q86",
    category: "general",
    question: "What makes Vocks Auto Repair different?",
    answer:
      "Clear communication, upfront estimates, skilled diagnostics, and fair pricing—you know what your car needs and what it costs before we begin.",
    keywords: ["different", "why choose", "why vocks"],
  },
  {
    id: "q87",
    category: "contact",
    question: "Can I speak with someone before bringing my car in?",
    answer:
      "Yes. Call (407) 283-4273—we are happy to discuss symptoms and whether you should drive in or tow.",
    keywords: ["speak", "talk", "before bringing"],
    ctaType: "call",
  },
  {
    id: "q88",
    category: "general",
    question: "Can I get help deciding what service I need?",
    answer:
      "Yes. Tell us what you are experiencing; we suggest likely services and whether an inspection or diagnostic is the right first step.",
    keywords: ["what service", "help decide", "not sure"],
    ctaType: "call",
  },
  {
    id: "q89",
    category: "services",
    question: "Do you handle mechanical repairs and maintenance?",
    answer:
      "Yes—that is our focus. From oil changes to complex diagnostics, we keep your vehicle reliable for Central Florida driving.",
    keywords: ["mechanical", "maintenance and repair", "full service"],
  },
  {
    id: "q90",
    category: "contact",
    question: "Can I use the contact form to request service?",
    answer:
      "Yes. Use the Contact page—include your vehicle and concern, and we will respond as soon as we can.",
    keywords: ["contact form", "website form", "request online"],
    ctaType: "contact",
  },
  {
    id: "q91",
    category: "timing",
    question: "Do you offer fast turnaround?",
    answer:
      "We work efficiently without cutting corners. Many maintenance items are same-day; bigger jobs get realistic time estimates up front.",
    keywords: ["fast", "quick turnaround", "same day"],
  },
  {
    id: "q92",
    category: "general",
    question: "Do you provide honest communication?",
    answer:
      "Yes—plain-language updates by phone or text so you always know status, cost, and what happens next.",
    keywords: ["honest", "communication", "updates"],
  },
  {
    id: "q93",
    category: "general",
    question: "Can you inspect strange smells from my car?",
    answer:
      "Yes—burning oil, coolant, rubber, or electrical smells can indicate serious issues. Pull over if you smell fuel or heavy burning.",
    keywords: ["smell", "odor", "burning smell"],
  },
  {
    id: "q94",
    category: "general",
    question: "Can you check fluid levels and condition?",
    answer:
      "Yes—oil, coolant, brake, power steering, and transmission fluids are checked during many services and can be part of an inspection.",
    keywords: ["fluid levels", "fluids", "top off"],
  },
  {
    id: "q95",
    category: "engine",
    question: "Do you help with engine performance issues?",
    answer:
      "Yes—lack of power, surging, and poor response—we test fuel trim, ignition, and airflow to restore performance.",
    keywords: ["performance", "lack of power", "sluggish"],
  },
  {
    id: "q96",
    category: "general",
    question: "What should I do if my vehicle feels unsafe to drive?",
    answer:
      "Pull over safely, avoid highway speeds, and call us. If brakes or steering feel wrong, consider a tow rather than risking a drive.",
    keywords: ["unsafe", "dangerous", "tow", "emergency"],
    ctaType: "call",
  },
  {
    id: "q97",
    category: "oil",
    question: "How often should I get an oil change?",
    answer:
      "Follow your owner’s manual—often 5k–10k miles for synthetic depending on conditions. Severe heat and short trips may need sooner intervals.",
    keywords: ["how often oil", "oil interval", "when oil change"],
  },
  {
    id: "q98",
    category: "brakes",
    question: "How often should brakes be inspected?",
    answer:
      "At least once a year or whenever you hear noise or feel change in pedal. We measure wear during many visits.",
    keywords: ["how often brakes", "brake inspection", "when brakes"],
  },
  {
    id: "q99",
    category: "general",
    question: "What should I do if my car is making a grinding noise?",
    answer:
      "Grinding often means metal-on-metal brakes or serious mechanical contact—reduce driving and call (407) 283-4273 for an inspection.",
    keywords: ["grinding", "grind", "metal noise"],
    ctaType: "call",
  },
  {
    id: "q100",
    category: "general",
    question: "How do I get started with Vocks Auto Repair?",
    answer:
      "Call (407) 283-4273 or use our contact form. Tell us your vehicle and concern—we will schedule service or advise the next step. We look forward to helping you.",
    keywords: ["get started", "new customer", "first time", "begin"],
    ctaType: "schedule",
  },
];
