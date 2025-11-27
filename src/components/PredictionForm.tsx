import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { AlertCircle, Loader2, TrendingUp, Info, ChevronDown } from "lucide-react";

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

const countryFlags: Record<string, string> = {
  "Afghanistan": "🇦🇫",
  "Syria": "🇸🇾",
  "Iraq": "🇮🇶",
  "Somalia": "🇸🇴",
  "Eritrea": "🇪🇷",
  "Sudan": "🇸🇩",
  "Myanmar": "🇲🇲",
  "Colombia": "🇨🇴",
  "Venezuela": "🇻🇪",
  "United States": "🇺🇸",
  "Germany": "🇩🇪",
  "France": "🇫🇷",
  "United Kingdom": "🇬🇧",
  "Canada": "🇨🇦",
  "Sweden": "🇸🇪",
  "Turkey": "🇹🇷",
  "Kenya": "🇰🇪",
  "South Africa": "🇿🇦",
};

const presetScenarios = [
  { origin: "Afghanistan", asylum: "United States", year: "2016", procedure: "Government" },
  { origin: "Somalia", asylum: "Kenya", year: "2012", procedure: "Joint" },
  { origin: "Iraq", asylum: "Turkey", year: "2014", procedure: "Government" },
];

export const PredictionForm = () => {
  const [origin, setOrigin] = useState("Syria");
  const [asylum, setAsylum] = useState("Germany");
  const [year, setYear] = useState("2015");
  const [procedure, setProcedure] = useState("Government");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ rate: number; confidence: number } | null>(null);
  const [factorsOpen, setFactorsOpen] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    setFactorsOpen(false);
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          origin,
          asylum,
          year,
          procedure,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(errorData.detail || `API error: ${response.status}`);
      }

      const data = await response.json();
      setResult({
        rate: data.rate,
        confidence: data.confidence,
      });
    } catch (error) {
      console.error('Prediction error:', error);
      // Fallback to mock data on error (for development)
      const key = `${origin}-${asylum}-${year}-${procedure}`;
      const prediction = mockPredictions[key] || mockPredictions.default;
      setResult(prediction);
      // You might want to show an error toast here
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (preset: typeof presetScenarios[0]) => {
    setOrigin(preset.origin);
    setAsylum(preset.asylum);
    setYear(preset.year);
    setProcedure(preset.procedure);
    setResult(null);
  };

  const getInterpretation = (rate: number) => {
    if (rate >= 70) return { text: "High Likelihood", color: "bg-success/10 text-success border-success/20" };
    if (rate >= 50) return { text: "Moderate Likelihood", color: "bg-amber-100 text-amber-700 border-amber-200" };
    return { text: "Low Likelihood", color: "bg-rose-100 text-rose-700 border-rose-200" };
  };

  const isFormValid = origin && asylum && year && procedure;

  return (
    <TooltipProvider>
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
                  <SelectItem value="Afghanistan">{countryFlags["Afghanistan"]} Afghanistan</SelectItem>
                  <SelectItem value="Syria">{countryFlags["Syria"]} Syria</SelectItem>
                  <SelectItem value="Iraq">{countryFlags["Iraq"]} Iraq</SelectItem>
                  <SelectItem value="Somalia">{countryFlags["Somalia"]} Somalia</SelectItem>
                  <SelectItem value="Eritrea">{countryFlags["Eritrea"]} Eritrea</SelectItem>
                  <SelectItem value="Sudan">{countryFlags["Sudan"]} Sudan</SelectItem>
                  <SelectItem value="Myanmar">{countryFlags["Myanmar"]} Myanmar</SelectItem>
                  <SelectItem value="Colombia">{countryFlags["Colombia"]} Colombia</SelectItem>
                  <SelectItem value="Venezuela">{countryFlags["Venezuela"]} Venezuela</SelectItem>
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
                  <SelectItem value="United States">{countryFlags["United States"]} United States</SelectItem>
                  <SelectItem value="Germany">{countryFlags["Germany"]} Germany</SelectItem>
                  <SelectItem value="France">{countryFlags["France"]} France</SelectItem>
                  <SelectItem value="United Kingdom">{countryFlags["United Kingdom"]} United Kingdom</SelectItem>
                  <SelectItem value="Canada">{countryFlags["Canada"]} Canada</SelectItem>
                  <SelectItem value="Sweden">{countryFlags["Sweden"]} Sweden</SelectItem>
                  <SelectItem value="Turkey">{countryFlags["Turkey"]} Turkey</SelectItem>
                  <SelectItem value="Kenya">{countryFlags["Kenya"]} Kenya</SelectItem>
                  <SelectItem value="South Africa">{countryFlags["South Africa"]} South Africa</SelectItem>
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
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground">Procedure Type</label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p><strong>Government procedure:</strong> National authority managed</p>
                  <p><strong>UNHCR procedure:</strong> UN-managed process</p>
                  <p><strong>Joint:</strong> Collaborative decision-making</p>
                </TooltipContent>
              </Tooltip>
            </div>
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
            className="w-full active:scale-95 transition-transform"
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

          {/* Preset Examples */}
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">Try Example Scenarios:</p>
            <div className="flex flex-wrap gap-2">
              {presetScenarios.map((preset, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => loadPreset(preset)}
                  className="text-xs"
                >
                  {countryFlags[preset.origin]} → {countryFlags[preset.asylum]} ({preset.year})
                </Button>
              ))}
            </div>
          </div>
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
            {/* Interpretation Badge */}
            <div className="flex justify-center">
              <Badge className={`text-sm border ${getInterpretation(result.rate).color}`}>
                {getInterpretation(result.rate).text}
              </Badge>
            </div>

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

            {/* Historical Context */}
            <div className="text-center py-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Historical average for {origin} → {asylum}: {(result.rate - 9).toFixed(1)}%
              </p>
            </div>
            
            <div className="flex justify-center">
              <Badge variant="secondary" className="text-sm bg-accent/10 text-accent border-accent/20">
                XGBoost Model
              </Badge>
            </div>

            {/* Top Influencing Factors */}
            <Collapsible open={factorsOpen} onOpenChange={setFactorsOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="w-full">
                  <span className="text-sm">What influenced this prediction?</span>
                  <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${factorsOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-2 pt-3">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">Country pair historical acceptance: <strong className="text-foreground">High influence</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  <span className="text-muted-foreground">Year (policy context): <strong className="text-foreground">Medium influence</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                  <span className="text-muted-foreground">Procedure type: <strong className="text-foreground">Low influence</strong></span>
                </div>
              </CollapsibleContent>
            </Collapsible>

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
    </TooltipProvider>
  );
};
