interface BarChartProps {
  title: string;
  data: { label: string; value: number }[];
}

const chartColors = [
  "bg-chart-1",
  "bg-chart-2", 
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export const BarChart = ({ title, data }: BarChartProps) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h3 className="text-xl font-medium text-foreground mb-6">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-sm text-muted-foreground">{item.value.toLocaleString()}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className={`h-full ${chartColors[index % chartColors.length]} transition-all duration-300 group-hover:opacity-80`}
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
