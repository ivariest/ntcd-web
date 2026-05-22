import {
  Binary,
  CloudCog,
  GraduationCap,
  ShieldCheck
} from "lucide-react";
import type { Service } from "@/lib/site-data";

type ServiceIconProps = {
  icon: Service["icon"];
  className?: string;
};

export function ServiceIcon({ icon, className = "" }: ServiceIconProps) {
  const icons = {
    code: Binary,
    cloud: CloudCog,
    shield: ShieldCheck,
    academy: GraduationCap
  };

  const Icon = icons[icon];

  return (
    <span className={`service-icon ${className}`} aria-hidden="true">
      <Icon size={22} strokeWidth={2.2} />
    </span>
  );
}
