import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  formula: string;
  impact: string;
  iconColor: string;
}

export const FeatureCard = ({ icon: Icon, title, formula, impact, iconColor }: FeatureCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
      <div className="flex items-start gap-3 mb-4">
        <Icon className={`h-6 w-6 ${iconColor} flex-shrink-0`} />
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>
      <div className="space-y-3">
        <div className="bg-muted/50 rounded p-3">
          <p className="text-xs text-muted-foreground mb-1">Formula</p>
          <code className="text-sm text-foreground font-mono">{formula}</code>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Impact</p>
          <p className="text-sm text-foreground">{impact}</p>
        </div>
      </div>
    </div>
  );
};
