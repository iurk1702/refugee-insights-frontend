import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

const models = [
  { name: "XGBoost", rmse: "0.439", mae: "0.137", r2: "—", status: "best" },
  { name: "Random Forest", rmse: "0.446", mae: "0.133", r2: "0.097", status: "" },
  { name: "Neural Network (PyTorch)", rmse: "0.138 (val)", mae: "—", r2: "—", status: "early-stop" },
  { name: "Polynomial Regression", rmse: "0.382 (CV)", mae: "0.163", r2: "—", status: "overfit" },
];

export const ModelComparison = () => {
  return (
    <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Model</TableHead>
            <TableHead className="font-semibold">RMSE</TableHead>
            <TableHead className="font-semibold">MAE</TableHead>
            <TableHead className="font-semibold">R²</TableHead>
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
  );
};
