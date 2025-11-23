interface LineChartProps {
  data: Array<{ year: number; [key: string]: number }>;
  lines: Array<{ key: string; label: string; color: string }>;
}

export const LineChart = ({ data, lines }: LineChartProps) => {
  const maxValue = Math.max(...data.flatMap(d => lines.map(l => d[l.key])));
  const minValue = 0;
  const range = maxValue - minValue;
  
  const getY = (value: number) => {
    return 100 - ((value - minValue) / range) * 100;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="relative h-80">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-muted-foreground">
          <span>{maxValue}%</span>
          <span>{Math.round(maxValue * 0.75)}%</span>
          <span>{Math.round(maxValue * 0.5)}%</span>
          <span>{Math.round(maxValue * 0.25)}%</span>
          <span>{minValue}%</span>
        </div>

        {/* Chart area */}
        <div className="ml-12 h-full relative">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((percent) => (
            <div
              key={percent}
              className="absolute w-full border-t border-border"
              style={{ top: `${percent}%` }}
            />
          ))}

          {/* Lines */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {lines.map((line, idx) => {
              const points = data.map((d, i) => {
                const x = (i / (data.length - 1)) * 100;
                const y = getY(d[line.key]);
                return `${x},${y}`;
              }).join(' ');

              return (
                <polyline
                  key={line.key}
                  points={points}
                  fill="none"
                  stroke={`hsl(var(--${line.color}))`}
                  strokeWidth="2"
                  className="transition-all duration-300 hover:stroke-[3px]"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* Data points */}
          {lines.map((line) => (
            <div key={line.key}>
              {data.map((d, i) => {
                const x = (i / (data.length - 1)) * 100;
                const y = getY(d[line.key]);
                return (
                  <div
                    key={`${line.key}-${i}`}
                    className="absolute w-2 h-2 rounded-full -ml-1 -mt-1 group cursor-pointer"
                    style={{ 
                      left: `${x}%`, 
                      top: `${y}%`,
                      backgroundColor: `hsl(var(--${line.color}))`
                    }}
                  >
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-border z-10">
                      {line.label}: {d[line.key]}% ({d.year})
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* X-axis */}
        <div className="absolute bottom-0 left-12 right-0 flex justify-between text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
          {data.map((d) => (
            <span key={d.year}>{d.year}</span>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-6 pt-4 border-t border-border">
        {lines.map((line) => (
          <div key={line.key} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: `hsl(var(--${line.color}))` }}
            />
            <span className="text-sm text-foreground">{line.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
