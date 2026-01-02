interface PieChartProps {
  data: { label: string; value: number; color: string }[];
}

export function PieChart({ data }: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  const slices = data.map(item => {
    const percentage = (item.value / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startX = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
    const startY = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
    const endX = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
    const endY = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
    const largeArc = angle > 180 ? 1 : 0;

    return {
      ...item,
      percentage: percentage.toFixed(1),
      path: `M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArc} 1 ${endX} ${endY} Z`,
    };
  });

  return (
    <div className="flex items-center gap-8">
      <svg viewBox="0 0 100 100" className="w-48 h-48">
        {slices.map((slice, index) => (
          <g key={index} className="hover:opacity-80 transition-opacity cursor-pointer">
            <path d={slice.path} fill={slice.color} />
          </g>
        ))}
        <circle cx="50" cy="50" r="20" fill="white" />
      </svg>
      <div className="space-y-3">
        {slices.map((slice, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: slice.color }}></div>
            <div>
              <p className="text-sm font-medium text-gray-900">{slice.label}</p>
              <p className="text-xs text-gray-600">{slice.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
