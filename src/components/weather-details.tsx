import { Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from 'lucide-react';

interface WeatherDetailsProps {
  data: {
    humidity: number;
    windSpeed: number;
    uvIndex: number;
    visibility: number;
    pressure: number;
    sunrise: string;
    sunset: string;
  };
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
  const details = [
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${data.windSpeed} mph`,
      color: 'text-blue-400',
      bg: 'bg-blue-50/50',
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${data.humidity}%`,
      color: 'text-cyan-400',
      bg: 'bg-cyan-50/50',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${data.visibility} km`,
      color: 'text-sky-400',
      bg: 'bg-sky-50/50',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${data.pressure} hPa`,
      color: 'text-teal-400',
      bg: 'bg-teal-50/50',
    },
    {
      icon: Sunrise,
      label: 'Sunrise',
      value: data.sunrise,
      color: 'text-amber-400',
      bg: 'bg-amber-50/50',
    },
    {
      icon: Sunset,
      label: 'Sunset',
      value: data.sunset,
      color: 'text-indigo-400',
      bg: 'bg-indigo-50/50',
    },
  ];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-sm p-6 border border-blue-50 h-fit sticky top-6">
      <h3 className="text-gray-600 mb-6">Weather Details</h3>
      
      <div className="space-y-4">
        {details.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-white/50 to-blue-50/30 hover:shadow-md transition-all duration-300"
            >
              <div className={`p-3 ${detail.bg} rounded-xl`}>
                <Icon className={`w-5 h-5 ${detail.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-gray-400">{detail.label}</p>
                <p className="text-gray-700">{detail.value}</p>
              </div>
            </div>
          );
        })}
        
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500">UV Index</span>
            <span className="text-gray-700">{data.uvIndex}</span>
          </div>
          <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${(data.uvIndex / 10) * 100}%` }}
            />
          </div>
          <p className="text-gray-400 mt-2">
            {data.uvIndex <= 2 ? 'Low' : data.uvIndex <= 5 ? 'Moderate' : data.uvIndex <= 7 ? 'High' : 'Very High'}
          </p>
        </div>
      </div>
    </div>
  );
}