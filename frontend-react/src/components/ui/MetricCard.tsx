import React from 'react';
import { cn } from '../../lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ElementType;
  className?: string;
  colorClass?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendUp = true,
  icon: Icon,
  className,
  colorClass = 'border-t-blue-500',
}) => {
  return (
    <div className={cn("glass-panel p-6 bg-white/80 border-t-4 hover:shadow-lg transition flex flex-col justify-between", colorClass, className)}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">{title}</h3>
          <p className="text-4xl font-black text-gray-800 mb-1">{value}</p>
        </div>
        {Icon && (
          <div className={cn("p-3 rounded-xl bg-opacity-10", colorClass.replace('border-t-', 'bg-').replace('text-', 'bg-'))}>
            <Icon className={cn("w-6 h-6", colorClass.replace('border-t-', 'text-'))} />
          </div>
        )}
      </div>
      <div className="mt-auto">
        {trend && (
          <p className={cn("text-sm font-medium", trendUp ? "text-green-600" : "text-red-500")}>
            {trendUp ? '↑' : '↓'} {trend}
          </p>
        )}
        {subtitle && !trend && <p className="text-sm font-medium text-gray-500">{subtitle}</p>}
      </div>
    </div>
  );
};
