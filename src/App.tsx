import { useState } from 'react';
import { SearchBar } from './components/search-bar';
import { CurrentWeather } from './components/current-weather';
import { Forecast } from './components/forecast';
import { WeatherDetails } from './components/weather-details';
import { HourlyForecast } from './components/hourly-forecast';

// Mock weather data
const weatherData: Record<string, any> = {
  'new york': {
    city: 'Casablanca',
    country: 'Morocco',
    current: {
      temp: 17,
      condition: 'Partly Cloudy',
      humidity: 20,
      windSpeed: 12,
      feelsLike: 17,
      uvIndex: 3,
      visibility: 10,
      pressure: 1013,
      sunrise: '7:45 AM',
      sunset: '6:30 PM',
    },
    forecast: [
      { day: 'Mon', high: 20, low: 9, condition: 'Cloudy' },
      { day: 'Tue', high: 18, low: 8, condition: 'Cloudy' },
      { day: 'Wed', high: 15, low: 8, condition: 'Rainy' },
      { day: 'Thu', high: 16, low: 10, condition: 'Cloudy' },
      { day: 'Fri', high: 15, low: 7, condition: 'Partly Cloudy' },
    ],
    hourly: [
      { time: '12 PM', temp: 17, condition: 'Partly Cloudy' },
      { time: '1 PM', temp: 18, condition: 'Partly Cloudy' },
      { time: '2 PM', temp: 19, condition: 'Cloudy' },
      { time: '3 PM', temp: 19, condition: 'Cloudy' },
      { time: '4 PM', temp: 18, condition: 'Cloudy' },
      { time: '5 PM', temp: 17, condition: 'Cloudy' },
    ],
  },
  'london': {
    city: 'London',
    country: 'UK',
    current: {
      temp: 59,
      condition: 'Rainy',
      humidity: 80,
      windSpeed: 15,
      feelsLike: 56,
      uvIndex: 2,
      visibility: 8,
      pressure: 1010,
      sunrise: '7:15 AM',
      sunset: '4:30 PM',
    },
    forecast: [
      { day: 'Mon', high: 61, low: 52, condition: 'Rainy' },
      { day: 'Tue', high: 63, low: 54, condition: 'Cloudy' },
      { day: 'Wed', high: 65, low: 55, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 62, low: 53, condition: 'Rainy' },
      { day: 'Fri', high: 60, low: 51, condition: 'Cloudy' },
    ],
    hourly: [
      { time: '12 PM', temp: 58, condition: 'Rainy' },
      { time: '1 PM', temp: 59, condition: 'Rainy' },
      { time: '2 PM', temp: 60, condition: 'Cloudy' },
      { time: '3 PM', temp: 60, condition: 'Cloudy' },
      { time: '4 PM', temp: 59, condition: 'Rainy' },
      { time: '5 PM', temp: 58, condition: 'Rainy' },
    ],
  },
  'tokyo': {
    city: 'Tokyo',
    country: 'JP',
    current: {
      temp: 68,
      condition: 'Sunny',
      humidity: 55,
      windSpeed: 8,
      feelsLike: 68,
      uvIndex: 5,
      visibility: 10,
      pressure: 1015,
      sunrise: '6:30 AM',
      sunset: '4:45 PM',
    },
    forecast: [
      { day: 'Mon', high: 70, low: 60, condition: 'Sunny' },
      { day: 'Tue', high: 72, low: 62, condition: 'Partly Cloudy' },
      { day: 'Wed', high: 69, low: 59, condition: 'Cloudy' },
      { day: 'Thu', high: 71, low: 61, condition: 'Sunny' },
      { day: 'Fri', high: 73, low: 63, condition: 'Sunny' },
    ],
    hourly: [
      { time: '12 PM', temp: 67, condition: 'Sunny' },
      { time: '1 PM', temp: 68, condition: 'Sunny' },
      { time: '2 PM', temp: 69, condition: 'Sunny' },
      { time: '3 PM', temp: 70, condition: 'Sunny' },
      { time: '4 PM', temp: 69, condition: 'Sunny' },
      { time: '5 PM', temp: 68, condition: 'Partly Cloudy' },
    ],
  },
  'paris': {
    city: 'Paris',
    country: 'FR',
    current: {
      temp: 64,
      condition: 'Cloudy',
      humidity: 70,
      windSpeed: 10,
      feelsLike: 62,
      uvIndex: 2,
      visibility: 9,
      pressure: 1012,
      sunrise: '7:00 AM',
      sunset: '5:00 PM',
    },
    forecast: [
      { day: 'Mon', high: 66, low: 55, condition: 'Cloudy' },
      { day: 'Tue', high: 68, low: 57, condition: 'Partly Cloudy' },
      { day: 'Wed', high: 65, low: 54, condition: 'Rainy' },
      { day: 'Thu', high: 67, low: 56, condition: 'Sunny' },
      { day: 'Fri', high: 69, low: 58, condition: 'Sunny' },
    ],
    hourly: [
      { time: '12 PM', temp: 63, condition: 'Cloudy' },
      { time: '1 PM', temp: 64, condition: 'Cloudy' },
      { time: '2 PM', temp: 65, condition: 'Cloudy' },
      { time: '3 PM', temp: 66, condition: 'Cloudy' },
      { time: '4 PM', temp: 65, condition: 'Cloudy' },
      { time: '5 PM', temp: 64, condition: 'Cloudy' },
    ],
  },
  'sydney': {
    city: 'Sydney',
    country: 'AU',
    current: {
      temp: 77,
      condition: 'Sunny',
      humidity: 60,
      windSpeed: 14,
      feelsLike: 75,
      uvIndex: 8,
      visibility: 10,
      pressure: 1014,
      sunrise: '5:45 AM',
      sunset: '7:30 PM',
    },
    forecast: [
      { day: 'Mon', high: 79, low: 68, condition: 'Sunny' },
      { day: 'Tue', high: 81, low: 70, condition: 'Sunny' },
      { day: 'Wed', high: 78, low: 67, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 76, low: 65, condition: 'Cloudy' },
      { day: 'Fri', high: 80, low: 69, condition: 'Sunny' },
    ],
    hourly: [
      { time: '12 PM', temp: 75, condition: 'Sunny' },
      { time: '1 PM', temp: 77, condition: 'Sunny' },
      { time: '2 PM', temp: 78, condition: 'Sunny' },
      { time: '3 PM', temp: 79, condition: 'Sunny' },
      { time: '4 PM', temp: 78, condition: 'Sunny' },
      { time: '5 PM', temp: 76, condition: 'Sunny' },
    ],
  },
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState('new york');
  const [error, setError] = useState('');

  const handleSearch = (city: string) => {
    const normalizedCity = city.toLowerCase().trim();
    if (weatherData[normalizedCity]) {
      setSelectedCity(normalizedCity);
      setError('');
    } else {
      setError('City not found. Try New York, London, Tokyo, Paris, or Sydney.');
    }
  };

  const data = weatherData[selectedCity];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-sky-50 to-cyan-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-blue-300 mb-2">Weather App</h1>
          <p className="text-blue-200">Get current weather and forecasts</p>
        </div>

        <SearchBar onSearch={handleSearch} error={error} />
        
        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CurrentWeather data={data} />
              <HourlyForecast hourly={data.hourly} />
              <Forecast forecast={data.forecast} />
            </div>
            <div>
              <WeatherDetails data={data.current} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}