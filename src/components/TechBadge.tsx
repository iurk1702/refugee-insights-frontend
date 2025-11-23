import { LucideIcon } from "lucide-react";

interface TechBadgeProps {
  icon: LucideIcon;
  name: string;
}

export const TechBadge = ({ icon: Icon, name }: TechBadgeProps) => {
  return (
    <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 flex flex-col items-center gap-3 transition-all duration-200 hover:bg-secondary/20">
      <Icon className="h-8 w-8 text-secondary" />
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  );
};
