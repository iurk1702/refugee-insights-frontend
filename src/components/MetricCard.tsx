import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  number: string;
  label: string;
  sublabel?: string;
  iconColor?: string;
  numberColor?: string;
}

export const MetricCard = ({
  icon: Icon,
  number,
  label,
  sublabel,
  iconColor = "text-muted-foreground",
  numberColor = "text-foreground",
}: MetricCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm transition-all duration-200 hover:shadow-md">
      <Icon className={`h-6 w-6 mb-3 ${iconColor}`} />
      <div className={`text-4xl font-bold mb-1 ${numberColor}`}>{number}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
      {sublabel && <div className="text-xs text-muted-foreground mt-1">{sublabel}</div>}
    </div>
  );
};
