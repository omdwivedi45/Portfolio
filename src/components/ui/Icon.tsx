import {
  BrainCircuit,
  Server,
  Cloud,
  Calculator,
  MonitorSmartphone,
  Database,
  Bot,
  Globe,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  type LucideProps,
} from "lucide-react";

const ICONS = {
  BrainCircuit,
  Server,
  Cloud,
  Calculator,
  MonitorSmartphone,
  Database,
  Bot,
  Globe,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = ICONS[name as keyof typeof ICONS] ?? Sparkles;
  return <Cmp {...props} />;
}
