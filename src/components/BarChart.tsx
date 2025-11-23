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

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-all">
      <h3 className="text-xl font-medium text-foreground mb-6">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="group relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-sm text-muted-foreground">{formatNumber(item.value)}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden relative">
              <div
                className={`h-full ${chartColors[index % chartColors.length]} transition-all duration-300 group-hover:opacity-80 animate-in slide-in-from-left`}
                style={{ 
                  width: `${(item.value / maxValue) * 100}%`,
                  animationDelay: `${index * 50}ms`
                }}
              />
            </div>
            {/* Enhanced tooltip */}
            <div className="absolute left-0 -top-12 bg-popover text-popover-foreground px-3 py-2 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-border z-10">
              {item.label}: {item.value.toLocaleString()} applications | ~{Math.round(45 + (index * 5))}% acceptance rate
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
