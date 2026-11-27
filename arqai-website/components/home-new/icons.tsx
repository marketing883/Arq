import {
  CalendarClock,
  DatabaseZap,
  Eye,
  Gift,
  Headset,
  HeartPulse,
  Landmark,
  ShieldAlert,
  Tags,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";

export const ACCELERATOR_ICONS: Record<string, LucideIcon> = {
  arqfwa: HeartPulse,
  arqloyalty: Gift,
  arqlogistics: Truck,
  arqbanker: Landmark,
  arqforecast: TrendingUp,
  arqlaborforecast: CalendarClock,
  arqsupport: Headset,
  arqdataq: DatabaseZap,
  arqvantage: Tags,
  arqsecops: ShieldAlert,
  arqeye: Eye,
};
