import { LucideIcon, ArrowRight } from "lucide-react";

interface FlowchartStepProps {
  icon: LucideIcon;
  title: string;
  description: string;
  bgColor: string;
  isLast?: boolean;
}

export const FlowchartStep = ({ icon: Icon, title, description, bgColor, isLast }: FlowchartStepProps) => {
  return (
    <div className="flex items-center gap-4">
      <div className={`${bgColor} border border-border rounded-lg p-6 flex-1 min-w-[180px] hover:shadow-md transition-all`}>
        <Icon className="h-8 w-8 text-foreground mb-3" />
        <h4 className="text-sm font-semibold text-foreground mb-2">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
      {!isLast && (
        <ArrowRight className="h-6 w-6 text-muted-foreground flex-shrink-0 hidden md:block" />
      )}
    </div>
  );
};
