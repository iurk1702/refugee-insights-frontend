import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const IntelOptimizationCard = () => {
  return (
    <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-6 shadow-sm mb-8">
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 rounded-full p-3">
          <Zap className="h-8 w-8 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            Intel OneAPI Optimization Impact
          </h3>
          <div className="flex items-baseline gap-3 mb-3">
            <span className="text-4xl font-bold text-primary">40% Faster</span>
            <span className="text-sm text-muted-foreground">Training Time</span>
          </div>
          <p className="text-base text-muted-foreground mb-4">
            Baseline: 8.3 min → Optimized: 5.0 min
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              DAAL4py
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              oneDNN
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Modin
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};
