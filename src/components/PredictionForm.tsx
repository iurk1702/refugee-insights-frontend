import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Loader2, TrendingUp } from "lucide-react";

const mockPredictions: Record<string, { rate: number; confidence: number }> = {
  "Afghanistan-Germany-2016-Government": { rate: 67.3, confidence: 12.4 },
  "Syria-United States-2015-UNHCR": { rate: 81.2, confidence: 8.7 },
  "Iraq-Turkey-2014-Government": { rate: 54.8, confidence: 15.2 },
  "Somalia-Kenya-2013-Joint": { rate: 46.1, confidence: 18.3 },
  "Eritrea-Sweden-2012-Government": { rate: 78.9, confidence: 9.5 },
  "Myanmar-United Kingdom-2014-Government": { rate: 72.4, confidence: 11.2 },
  "Colombia-Canada-2015-UNHCR": { rate: 58.6, confidence: 14.8 },
  "Venezuela-France-2016-Government": { rate: 63.7, confidence: 13.1 },
  "Sudan-South Africa-2013-Joint": { rate: 51.2, confidence: 16.9 },
  "default": { rate: 62.5, confidence: 14.0 },
};

export const PredictionForm = () => {
  const [origin, setOrigin] = useState("");
  const [asylum, setAsylum] = useState("");
  const [year, setYear] = useState("");
  const [procedure, setProcedure] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ rate: number; confidence: number } | null>(null);

  const handlePredict = () => {
    setLoading(true);
    setTimeout(() => {
      const key = `${origin}-${asylum}-${year}-${procedure}`;
      const prediction = mockPredictions[key] || mockPredictions.default;
      setResult(prediction);
      setLoading(false);
    }, 500);
  };

  const isFormValid = origin && asylum && year && procedure;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Form Column */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Predict Acceptance Rate</h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Origin Country</label>
            <Select value={origin} onValueChange={setOrigin}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select country of origin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Afghanistan">Afghanistan</SelectItem>
                <SelectItem value="Syria">Syria</SelectItem>
                <SelectItem value="Iraq">Iraq</SelectItem>
                <SelectItem value="Somalia">Somalia</SelectItem>
                <SelectItem value="Eritrea">Eritrea</SelectItem>
                <SelectItem value="Sudan">Sudan</SelectItem>
                <SelectItem value="Myanmar">Myanmar</SelectItem>
                <SelectItem value="Colombia">Colombia</SelectItem>
                <SelectItem value="Venezuela">Venezuela</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Asylum Country</label>
            <Select value={asylum} onValueChange={setAsylum}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select destination country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="United States">United States</SelectItem>
                <SelectItem value="Germany">Germany</SelectItem>
                <SelectItem value="France">France</SelectItem>
                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                <SelectItem value="Canada">Canada</SelectItem>
                <SelectItem value="Sweden">Sweden</SelectItem>
                <SelectItem value="Turkey">Turkey</SelectItem>
                <SelectItem value="Kenya">Kenya</SelectItem>
                <SelectItem value="South Africa">South Africa</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Year</label>
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 17 }, (_, i) => 2000 + i).map((y) => (
                  <SelectItem key={y} value={y.toString()}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Procedure Type</label>
            <Select value={procedure} onValueChange={setProcedure}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select procedure type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Government">Government procedure</SelectItem>
                <SelectItem value="UNHCR">UNHCR procedure</SelectItem>
                <SelectItem value="Joint">Joint procedure</SelectItem>
                <SelectItem value="Unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handlePredict}
            disabled={!isFormValid || loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Predict Acceptance Rate"
            )}
          </Button>
        </div>
      </div>

      {/* Results Column */}
      <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
        {!result ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <TrendingUp className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Enter details to see prediction</p>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center">
              <div className="text-6xl font-bold text-success mb-2">
                {result.rate.toFixed(1)}%
              </div>
              <div className="text-lg text-foreground font-medium mb-1">
                Predicted Acceptance Rate
              </div>
              <div className="text-sm text-muted-foreground">
                ±{result.confidence.toFixed(1)}% confidence interval
              </div>
            </div>
            
            <div className="flex justify-center">
              <Badge variant="secondary" className="text-sm">
                XGBoost Model
              </Badge>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex items-start gap-2 text-xs text-muted-foreground italic">
                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <p>Educational demonstration only. Not for real asylum decisions.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
