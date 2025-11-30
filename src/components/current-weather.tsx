import { Cloud, CloudRain, Sun, CloudDrizzle, Wind, Droplets, MapPin } from 'lucide-react';

interface CurrentWeatherProps {
  data: {
    city: string;
    country: string;
    current: {
      temp: number;
      condition: string;
      humidity: number;
      windSpeed: number;
      feelsLike: number;
    };
  };
}

function getWeatherIcon(condition: string, size: string) {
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

export function CurrentWeather({ data }: CurrentWeatherProps) {
  const { city, country, current } = data;

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-sm p-8 border border-blue-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/30 to-cyan-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-blue-400" />
          <div>
            <h2 className="text-gray-700">{city}, {country}</h2>
            <p className="text-gray-400">Sunday, November 30, 2025</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline mb-2">
              <span className="text-8xl text-gray-700">{current.temp}°</span>
              <span className="text-gray-400 ml-2">C</span>
            </div>
            <p className="text-gray-600 mb-1">{current.condition}</p>
            <p className="text-gray-400">Feels like {current.feelsLike}°</p>
          </div>

          <div className="text-blue-300">
            {getWeatherIcon(current.condition, 'w-32 h-32')}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-blue-50">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-blue-50/30 hover:bg-blue-50/50 transition-all">
            <div className="p-3 bg-blue-50/50 rounded-2xl">
              <Wind className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <p className="text-gray-400">Wind</p>
              <p className="text-gray-600">{current.windSpeed} mph</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-blue-50/30 hover:bg-blue-50/50 transition-all">
            <div className="p-3 bg-blue-50/50 rounded-2xl">
              <Droplets className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <p className="text-gray-400">Humidity</p>
              <p className="text-gray-600">{current.humidity}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}