import {
  MessageSquareWarning, UserPlus, ReceiptText, Laptop, CalendarDays, Workflow,
  Map, Share2, ShieldAlert, Compass,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  MessageSquareWarning, UserPlus, ReceiptText, Laptop, CalendarDays, Workflow,
  Map, Share2, ShieldAlert, Compass,
};
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name] || Workflow;
  return <C className={className} />;
}
