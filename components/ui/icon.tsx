import {
  CircleHelp,
  CodeXml,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  MessageCircle,
  Puzzle,
  Repeat,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  Unplug,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/site";

const icons: Record<IconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  ai: Sparkles,
  website: Globe,
  api: Server,
  help: CircleHelp,
  ownership: Target,
  code: CodeXml,
  chat: MessageCircle,
  shield: ShieldCheck,
  support: LifeBuoy,
  repeat: Repeat,
  unplug: Unplug,
  "trending-down": TrendingDown,
  puzzle: Puzzle,
  users: Users,
};

interface IconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

/** Decorative icon looked up by name from content. */
export function Icon({ name, className, strokeWidth = 1.75 }: IconProps) {
  const Svg = icons[name];
  return <Svg aria-hidden="true" focusable="false" className={className} strokeWidth={strokeWidth} />;
}
