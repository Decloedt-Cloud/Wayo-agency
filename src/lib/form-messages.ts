import type { Locale } from "@/lib/locale";

export const formErrors: Record<Locale, Record<"name" | "email" | "offer" | "stack" | "message" | "consent", string>> = {
  en: {
    name: "Enter a name (2 to 120 characters).",
    email: "Enter a valid email.",
    offer: "Choose an offer.",
    stack: "200 characters maximum.",
    message: "Describe your problem (10 to 4000 characters).",
    consent: "Consent is required.",
  },
};
