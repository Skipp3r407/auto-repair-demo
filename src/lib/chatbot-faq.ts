import type { ChatbotCategory } from "@/lib/chatbot-types";
import { chatbotFaqItems } from "@/lib/chatbot-faq-data";

export { chatbotFaqItems };

export const faqCategories: ChatbotCategory[] = [
  { id: "general", label: "General" },
  { id: "services", label: "Services" },
  { id: "diagnostics", label: "Engine diagnostics" },
  { id: "oil", label: "Oil changes" },
  { id: "brakes", label: "Brakes" },
  { id: "batteries", label: "Batteries" },
  { id: "ac", label: "A/C" },
  { id: "engine", label: "Engine repair" },
  { id: "suspension", label: "Suspension" },
  { id: "electrical", label: "Electrical" },
  { id: "appointments", label: "Appointments" },
  { id: "pricing", label: "Pricing & estimates" },
  { id: "location", label: "Location & areas" },
  { id: "vehicleTypes", label: "Vehicle types" },
  { id: "timing", label: "Timing" },
  { id: "contact", label: "Contact" },
];

/** Welcome row: popular quick picks (FAQ ids or static keys). */
export const welcomeQuickActions = [
  { id: "w1", label: "Services", faqId: "q1" as const },
  { id: "w2", label: "Hours", staticKey: "hours" as const },
  { id: "w3", label: "Location", faqId: "q3" as const },
  { id: "w4", label: "Estimates", faqId: "q10" as const },
  { id: "w5", label: "Oil change", faqId: "q13" as const },
  { id: "w6", label: "Brake repair", faqId: "q19" as const },
] as const;

export const staticQuickReplies: Record<string, string> = {
  hours:
    "Hours: Monday–Friday 8:00am–5:30pm; Saturday by appointment; Sunday closed. Call (407) 283-4273 to book.",
};
