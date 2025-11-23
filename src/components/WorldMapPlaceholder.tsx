interface WorldMapPlaceholderProps {
  title: string;
  subtitle: string;
  topCountries: string[];
  colorScale: string;
}

export const WorldMapPlaceholder = ({ title, subtitle, topCountries, colorScale }: WorldMapPlaceholderProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h3 className="text-xl font-medium text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{subtitle}</p>
      
      {/* Placeholder for actual map */}
      <div className="aspect-[2/1] bg-muted/30 rounded-lg flex items-center justify-center border border-border">
        <div className="text-center space-y-3 p-6">
          <svg className="w-24 h-24 mx-auto text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-muted-foreground">World Map Visualization</p>
          <p className="text-xs text-muted-foreground italic">(Choropleth implementation placeholder)</p>
        </div>
      </div>

      {/* Top countries legend */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Top Regions:</p>
        <div className="flex flex-wrap gap-2">
          {topCountries.map((country, idx) => (
            <span 
              key={country}
              className="text-xs px-2 py-1 rounded-full border border-border"
              style={{
                backgroundColor: `hsl(var(--${colorScale}))`,
                opacity: 1 - (idx * 0.2)
              }}
            >
              {country}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
