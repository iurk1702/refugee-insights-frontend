import { MetricCard } from "@/components/MetricCard";
import { PredictionForm } from "@/components/PredictionForm";
import { ModelComparison } from "@/components/ModelComparison";
import { BarChart } from "@/components/BarChart";
import { TechBadge } from "@/components/TechBadge";
import { LineChart } from "@/components/LineChart";
import { FeatureCard } from "@/components/FeatureCard";
import { FlowchartStep } from "@/components/FlowchartStep";
import { WorldMapPlaceholder } from "@/components/WorldMapPlaceholder";
import { InsightCard } from "@/components/InsightCard";
import { IntelOptimizationCard } from "@/components/IntelOptimizationCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Database, 
  Trophy, 
  Calendar, 
  AlertTriangle,
  Github,
  FileText,
  Download,
  Cpu,
  BrainCircuit,
  Network,
  BarChart3,
  Globe,
  Code2,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Zap
} from "lucide-react";

const originData = [
  { label: "Syria", value: 245000 },
  { label: "Afghanistan", value: 198000 },
  { label: "Iraq", value: 156000 },
  { label: "Somalia", value: 134000 },
  { label: "Eritrea", value: 112000 },
  { label: "Sudan", value: 98000 },
  { label: "Myanmar", value: 87000 },
  { label: "Colombia", value: 76000 },
  { label: "Venezuela", value: 68000 },
  { label: "Other", value: 156064 },
];

const asylumData = [
  { label: "United States", value: 312000 },
  { label: "Germany", value: 287000 },
  { label: "Turkey", value: 234000 },
  { label: "Kenya", value: 189000 },
  { label: "France", value: 176000 },
  { label: "United Kingdom", value: 145000 },
  { label: "Canada", value: 132000 },
  { label: "Sweden", value: 118000 },
  { label: "South Africa", value: 97000 },
  { label: "Other", value: 140064 },
];

const temporalData = [
  { year: 2000, US: 45, Germany: 62, Turkey: 38, France: 58, Kenya: 52 },
  { year: 2005, US: 48, Germany: 65, Turkey: 41, France: 61, Kenya: 55 },
  { year: 2010, US: 52, Germany: 71, Turkey: 48, France: 65, Kenya: 58 },
  { year: 2015, US: 58, Germany: 78, Turkey: 56, France: 70, Kenya: 62 },
  { year: 2016, US: 61, Germany: 82, Turkey: 59, France: 73, Kenya: 64 },
];

const temporalLines = [
  { key: "US", label: "United States", color: "primary" },
  { key: "Germany", label: "Germany", color: "accent" },
  { key: "Turkey", label: "Turkey", color: "chart-3" },
  { key: "France", label: "France", color: "chart-4" },
  { key: "Kenya", label: "Kenya", color: "chart-5" },
];

const Index = () => {
  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-background py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="default" className="bg-accent text-accent-foreground mb-4">
            Intel OneAPI Hackathon 2023 - Semifinalist
          </Badge>
          <h1 className="text-5xl font-bold text-foreground leading-tight">
            Refugee Status Determination Predictor
          </h1>
          <p className="text-xl text-muted-foreground">
            Machine Learning System for UNHCR Asylum Decision Support
          </p>
          <p className="text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Analyzing 80,064 asylum cases (2000-2016) to predict acceptance rates using XGBoost, 
            Random Forest, and Neural Networks. Addressing UN SDG Goal 16.
          </p>
          <Button size="lg" onClick={scrollToDemo}>
            Try Prediction Demo
          </Button>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <MetricCard
              icon={Database}
              number="80,064"
              label="Asylum Cases Analyzed"
            />
            <MetricCard
              icon={Trophy}
              number="0.439"
              label="XGBoost RMSE"
              sublabel="Best performing model"
              iconColor="text-accent"
              numberColor="text-primary"
            />
            <MetricCard
              icon={Calendar}
              number="2000-2016"
              label="Historical Data Range"
            />
          </div>
        </div>
      </section>

      {/* Prediction Demo */}
      <section id="demo" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <PredictionForm />
        </div>
      </section>

      {/* Key Insights */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Key Insights
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <InsightCard
              icon={TrendingUp}
              stat="73% average"
              context="For top 5 origin countries in 2016"
              iconColor="text-success"
            />
            <InsightCard
              icon={Globe}
              stat="195 countries"
              context="Comprehensive global coverage"
              iconColor="text-primary"
            />
            <InsightCard
              icon={Clock}
              stat="~3 year avg"
              context="Current UNHCR backlog processing time"
              iconColor="text-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Our Approach
          </h2>
          <div className="flex flex-col md:flex-row items-stretch gap-4 overflow-x-auto pb-4">
            <FlowchartStep
              icon={Database}
              title="Data Collection"
              description="UNHCR Dataset (129,680 records)"
              bgColor="bg-muted/30"
            />
            <FlowchartStep
              icon={Filter}
              title="Preprocessing"
              description="Cleaning & Feature Engineering (→80,064 usable)"
              bgColor="bg-muted/30"
            />
            <FlowchartStep
              icon={Code2}
              title="Model Training"
              description="XGBoost, Random Forest, Neural Net, Polynomial"
              bgColor="bg-primary/5"
            />
            <FlowchartStep
              icon={Zap}
              title="Optimization"
              description="Intel OneAPI (DAAL4py, oneDNN)"
              bgColor="bg-accent/10"
            />
            <FlowchartStep
              icon={BarChart3}
              title="Evaluation"
              description="RMSE, MAE, Cross-validation"
              bgColor="bg-muted/30"
              isLast
            />
          </div>
        </div>
      </section>

      {/* Feature Engineering */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-semibold text-foreground">
              Engineered Features
            </h2>
            <p className="text-base text-muted-foreground">
              We created derived metrics to improve model accuracy
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={CheckCircle}
              title="Acceptance Rate"
              formula="decisions_recognized / total_applications"
              impact="Primary target variable"
              iconColor="text-success"
            />
            <FeatureCard
              icon={XCircle}
              title="Rejection Rate"
              formula="rejected / total_applications"
              impact="Strong inverse correlation (-0.78)"
              iconColor="text-rose-500"
            />
            <FeatureCard
              icon={Clock}
              title="Decision Pending Rate"
              formula="decisions_other / total_applications"
              impact="Indicates procedural complexity"
              iconColor="text-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Model Comparison */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Model Performance Comparison
          </h2>
          <ModelComparison />
        </div>
      </section>

      {/* Geographic Visualization */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Global Refugee Patterns
          </h2>
          
          {/* World Maps */}
          <div className="grid md:grid-cols-2 gap-8">
            <WorldMapPlaceholder
              title="Refugee Applications by Origin"
              subtitle="Distribution of asylum seekers worldwide"
              topCountries={["Syria", "Afghanistan", "Iraq"]}
              colorScale="primary"
            />
            <WorldMapPlaceholder
              title="Asylum Decisions by Destination"
              subtitle="Countries receiving most applications"
              topCountries={["United States", "Germany", "Turkey"]}
              colorScale="chart-3"
            />
          </div>

          {/* Bar Charts */}
          <div className="grid md:grid-cols-2 gap-8">
            <BarChart title="Top 10 Countries of Origin" data={originData} />
            <BarChart title="Top 10 Asylum Destinations" data={asylumData} />
          </div>
        </div>
      </section>

      {/* Temporal Trends */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Acceptance Rate Trends Over Time
          </h2>
          <LineChart data={temporalData} lines={temporalLines} />
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-foreground text-center">
            Technologies Used
          </h2>
          
          <IntelOptimizationCard />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <TechBadge icon={Cpu} name="Intel OneAPI" />
            <TechBadge icon={BrainCircuit} name="XGBoost" />
            <TechBadge icon={Network} name="PyTorch" />
            <TechBadge icon={BarChart3} name="scikit-learn" />
            <TechBadge icon={Code2} name="Modin" />
            <TechBadge icon={Globe} name="GeoPandas" />
          </div>
        </div>
      </section>

      {/* Ethical Considerations */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-8 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-foreground">
                  Important Ethical Note
                </h2>
                <p className="text-base text-foreground">
                  This project is an academic exploration of asylum patterns, not a deployment-ready system.
                </p>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">⚠️</span>
                    <span>Models may inherit historical biases from training data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">⚠️</span>
                    <span>Predictions should never replace human judgment in asylum decisions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">⚠️</span>
                    <span>Real-world systems require extensive fairness audits and bias mitigation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">⚠️</span>
                    <span>Data privacy must protect sensitive applicant information</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <p className="text-lg font-medium text-foreground">
              Developed by Vaarunay Kaushal & Arihant Gupta
            </p>
            <p className="text-sm text-muted-foreground">
              MIT Manipal | Intel OneAPI Hackathon 2023
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" asChild className="hover:-translate-y-1 transition-transform">
              <a href="https://github.com/yourusername/refugee-rsd-predictor" className="flex items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub Repository
              </a>
            </Button>
            <Button variant="outline" asChild className="hover:-translate-y-1 transition-transform">
              <a href="https://medium.com/@yourname/refugee-prediction-ml" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Technical Blog
              </a>
            </Button>
            <Button variant="outline" asChild className="hover:-translate-y-1 transition-transform">
              <a href="#" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Download Report
              </a>
            </Button>
          </div>

          <div className="pt-6 space-y-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Built with Lovable • Powered by Intel OneAPI • Data from UNHCR
            </p>
            <p className="text-xs text-muted-foreground">
              MIT License | UNHCR Data
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
