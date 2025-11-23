import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Award, Info } from "lucide-react";

const models = [
  { name: "XGBoost", rmse: "0.439", mae: "0.137", r2: "—", status: "best" },
  { name: "Random Forest", rmse: "0.446", mae: "0.133", r2: "0.097", status: "" },
  { name: "Neural Network (PyTorch)", rmse: "0.138 (val)", mae: "—", r2: "—", status: "early-stop" },
  { name: "Polynomial Regression", rmse: "0.382 (CV)", mae: "0.163", r2: "—", status: "overfit" },
];

export const ModelComparison = () => {
  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Model</TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-2">
                    RMSE
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Root Mean Squared Error. Measures prediction accuracy. Lower is better. Typical range: 0.3-0.5 for this problem.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-2">
                    MAE
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Mean Absolute Error. Average prediction error in percentage points.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-2">
                    R²
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Coefficient of determination. 1.0 = perfect fit, 0 = no predictive power.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
        <TableBody>
          {models.map((model, index) => (
            <TableRow 
              key={index}
              className={model.status === "best" ? "bg-primary/5" : ""}
            >
              <TableCell className="font-medium">{model.name}</TableCell>
              <TableCell>{model.rmse}</TableCell>
              <TableCell>{model.mae}</TableCell>
              <TableCell>{model.r2}</TableCell>
              <TableCell>
                {model.status === "best" && (
                  <Badge variant="default" className="bg-accent text-accent-foreground">
                    <Award className="h-3 w-3 mr-1" />
                    Best
                  </Badge>
                )}
                {model.status === "early-stop" && (
                  <span className="text-sm text-muted-foreground">Early stopped</span>
                )}
                {model.status === "overfit" && (
                  <span className="text-sm text-muted-foreground">Overfit on test</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
    <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-2">
      <span className="text-primary">⚡</span> All models trained on Intel Xeon processors with OneAPI optimization
    </p>
      </div>
    </TooltipProvider>
  );
};
