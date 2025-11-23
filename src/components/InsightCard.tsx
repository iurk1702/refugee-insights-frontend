import { LucideIcon } from "lucide-react";

interface InsightCardProps {
  icon: LucideIcon;
  stat: string;
  context: string;
  iconColor: string;
}

export const InsightCard = ({ icon: Icon, stat, context, iconColor }: InsightCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
      <Icon className={`h-8 w-8 ${iconColor} mb-4`} />
      <div className="text-3xl font-bold text-foreground mb-2">{stat}</div>
      <p className="text-sm text-muted-foreground">{context}</p>
    </div>
  );
};
