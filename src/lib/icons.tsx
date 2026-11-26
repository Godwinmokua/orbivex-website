import {
  Code2,
  Network,
  ShieldCheck,
  Cloud,
  Cpu,
  Compass,
  Layers,
  Workflow,
  Globe,
  Database,
  Server,
  Landmark,
  GraduationCap,
  HeartPulse,
  Radio,
  ShoppingBag,
  Factory,
  Building2,
  Terminal,
  Boxes,
  Lock,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  code: Code2,
  network: Network,
  shield: ShieldCheck,
  cloud: Cloud,
  cpu: Cpu,
  compass: Compass,
  layers: Layers,
  workflow: Workflow,
  globe: Globe,
  database: Database,
  server: Server,
  finance: Landmark,
  education: GraduationCap,
  healthcare: HeartPulse,
  telecom: Radio,
  retail: ShoppingBag,
  manufacturing: Factory,
  government: Building2,
  terminal: Terminal,
  boxes: Boxes,
  lock: Lock,
  sparkles: Sparkles,
};

export function getBrandIcon(name: string): LucideIcon {
  return ICON_MAP[name?.toLowerCase()] || Layers;
}
