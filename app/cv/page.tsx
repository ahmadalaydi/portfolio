import type { Metadata } from "next";
import { CvContent } from "@/components/CvContent";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  // Tab title is set by LanguageProvider so it follows the chosen language.
  description: `${profile.name}, ${profile.role}.`,
};

export default function CvPage() {
  return <CvContent />;
}
