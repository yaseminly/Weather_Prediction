import { Cloud, CloudRain, Sun, CloudDrizzle } from 'lucide-react';

interface HourlyData {
  time: string;
  temp: number;
  condition: string;
}

interface HourlyForecastProps {
  hourly: HourlyData[];
}

function getWeatherIcon(condition: string, size: string = 'w-6 h-6') {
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

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-sm p-6 border border-blue-50">
      <h3 className="text-gray-600 mb-4">Today's Forecast</h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2">
        {hourly.map((hour, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gradient-to-b from-blue-50/50 to-cyan-50/30 hover:shadow-md transition-all duration-300 border border-blue-50/50 min-w-[90px]"
          >
            <p className="text-gray-500">{hour.time}</p>
            <div className="text-blue-300">
              {getWeatherIcon(hour.condition)}
            </div>
            <p className="text-gray-700">{hour.temp}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}