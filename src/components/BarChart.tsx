interface BarChartProps {
  data: { label: string; value: number; maxValue?: number }[];
  height?: number;
  color?: string;
}

export function BarChart({ data, height = 200, color = '#3b82f6' }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.maxValue || d.value));

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-4" style={{ height: `${height}px` }}>
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * 100;
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center" style={{ height: '100%' }}>
                <div
                  className="w-full rounded-t-lg transition-all duration-300 hover:opacity-80 relative group"
                  style={{
                    height: `${barHeight}%`,
                    backgroundColor: color,
                    minHeight: '4px'
                  }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.value}
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-600 font-medium">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
