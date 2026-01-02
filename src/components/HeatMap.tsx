interface HeatMapProps {
  data: { label: string; value: number }[];
}

export function HeatMap({ data }: HeatMapProps) {
  const maxValue = Math.max(...data.map(d => d.value));

  const getColor = (value: number) => {
    const intensity = value / maxValue;
    if (intensity >= 0.8) return 'bg-green-500';
    if (intensity >= 0.6) return 'bg-green-400';
    if (intensity >= 0.4) return 'bg-yellow-400';
    if (intensity >= 0.2) return 'bg-orange-400';
    return 'bg-red-400';
  };

  return (
    <div className="grid grid-cols-5 gap-2">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center gap-2">
          <div
            className={`w-full aspect-square rounded-lg ${getColor(item.value)} hover:scale-110 transition-transform cursor-pointer relative group`}
          >
            <div className="absolute inset-0 flex items-center justify-center text-white font-semibold text-sm">
              {item.value}%
            </div>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}: {item.value}%
            </div>
          </div>
          <span className="text-xs text-gray-600 text-center">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
