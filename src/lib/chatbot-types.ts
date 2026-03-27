export type ChatbotCtaType = "call" | "contact" | "schedule";

export type ChatbotFaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
  ctaType?: ChatbotCtaType;
};

export type ChatbotCategory = {
  id: string;
  label: string;
};
