import { Course } from "@/types";
import {
  BarChart3,
  Briefcase,
  Code2,
  Cpu,
  Network,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface CourseIconProps {
  name: Course["iconName"];
  className?: string;
}

export function CourseIcon({ name, className = "h-5 w-5" }: CourseIconProps) {
  switch (name) {
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "barChart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
