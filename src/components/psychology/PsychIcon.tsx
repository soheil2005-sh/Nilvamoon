import {
  BookOpen,
  Brain,
  ClipboardList,
  Clock,
  CloudRain,
  Compass,
  Fingerprint,
  HeartHandshake,
  HeartPulse,
  MessageCircleQuestion,
  ShieldCheck,
  Sprout,
  Waves,
  type LucideIcon,
} from "lucide-react";

/** آیکون‌های مجاز دسته‌های روان‌شناسی؛ همه از lucide-react. */
const ICONS: Record<string, LucideIcon> = {
  mind: Brain,
  heart: HeartPulse,
  wave: Waves,
  cloud: CloudRain,
  hands: HeartHandshake,
  compass: Compass,
  shield: ShieldCheck,
  masks: Fingerprint,
  sprout: Sprout,
  clipboard: ClipboardList,
  book: BookOpen,
  faq: MessageCircleQuestion,
  clock: Clock,
};

export default function PsychIcon({
  name = "mind",
  size = 18,
  strokeWidth = 1.7,
  className,
}: {
  name?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Brain;

  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}
