import { Cloud, CloudRain, Sun, CloudDrizzle } from 'lucide-react';

interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
}

interface ForecastProps {
  forecast: ForecastDay[];
}

function getWeatherIcon(condition: string, size: string = 'w-8 h-8') {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes('rain')) {
    return <CloudRain className={size} />;
  } else if (lowerCondition.includes('cloud') && !lowerCondition.includes('partly')) {
    return <Cloud className={size} />;
  } else if (lowerCondition.includes('partly')) {
    return <CloudDrizzle className={size} />;
  } else {
    return <Sun className={size} />;
  }
}

export function Forecast({ forecast }: ForecastProps) {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-sm p-6 border border-blue-50">
      <h3 className="text-gray-600 mb-4">5-Day Forecast</h3>
      
      <div className="space-y-3">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-blue-50/50 to-cyan-50/30 hover:shadow-md transition-all duration-300 border border-blue-50/50"
          >
            <div className="flex items-center gap-4 flex-1">
              <p className="text-gray-600 w-12">{day.day}</p>
              <div className="text-blue-300 flex items-center gap-2">
                {getWeatherIcon(day.condition)}
                <span className="text-gray-500">{day.condition}</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-gray-700">{day.high}°</span>
                <div className="w-24 h-1.5 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full" />
                <span className="text-gray-400">{day.low}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}