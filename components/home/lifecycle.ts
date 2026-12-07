import {
  BadgeCheck,
  CalendarDays,
  ClipboardCheck,
  FilePen,
  FileText,
  Receipt,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import heroContent from "@/data/hero.json";

/**
 * The one job lifecycle shown on the home page. The hero Copilot, the job
 * timeline, and any other stage list read from here so they never drift.
 * Content lives in data/hero.json.
 */
export type LifecycleStage = {
  /** Word shown in the rotating headline ("…for your Leads"). */
  word: string;
  /** Short stage label. */
  label: string;
  icon: LucideIcon;
  prompt: string;
  answer: string;
  chips: string[];
  action: string;
};

const icons = new Map<string, LucideIcon>([
  ["user-plus", UserPlus],
  ["clipboard-check", ClipboardCheck],
  ["file-text", FileText],
  ["calendar-days", CalendarDays],
  ["file-pen", FilePen],
  ["badge-check", BadgeCheck],
  ["receipt", Receipt],
]);

export const lifecycle: LifecycleStage[] = heroContent.copilot.stages.map(
  (stage) => ({ ...stage, icon: icons.get(stage.icon) ?? FileText }),
);
