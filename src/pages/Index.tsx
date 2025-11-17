import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LocationSelector } from "@/components/LocationSelector";
import { WeatherCard } from "@/components/WeatherCard";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CloudSun } from "lucide-react";
<link rel="icon" type="image/x-icon" href="./public/favicon.ico" />
interface WeatherData {
  location: {
    name: string;
    country: string;
  };
  forecast: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        mintemp_c: number;
        condition: {
          text: string;
          icon: string;
        };
        avghumidity: number;
        maxwind_kph: number;
        avgvis_km: number;
        air_quality?: {
          pm2_5: number;
          pm10: number;
        };
      };
    }>;
  };
}

const Index = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchWeather = async () => {
    if (!selectedCity || !selectedCountry) {
      toast({
        title: "Selection Required",
        description: "Please select both country and city",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('weather-forecast', {
        body: { city: selectedCity, country: selectedCountry }
      });

      if (error) throw error;

      setWeatherData(data);
      toast({
        title: "Weather Updated",
        description: `Showing 3-day forecast for ${data.location.name}`,
      });
    } catch (error) {
      console.error('Error fetching weather:', error);
      toast({
        title: "Error",
        description: "Failed to fetch weather data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CloudSun className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Weather Forecast
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Get accurate 3-day weather predictions with air quality information
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8">
            <LocationSelector
              selectedCountry={selectedCountry}
              selectedCity={selectedCity}
              onCountryChange={setSelectedCountry}
              onCityChange={setSelectedCity}
            />
            
            <Button
              onClick={fetchWeather}
              disabled={loading || !selectedCity}
              className="w-full mt-6 h-12 text-base font-semibold"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Loading Weather Data...
                </>
              ) : (
                "Get Weather Forecast"
              )}
            </Button>
          </div>
        </div>

        {weatherData && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {weatherData.location.name}, {weatherData.location.country}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {weatherData.forecast.forecastday.map((day, index) => (
                <WeatherCard
                  key={day.date}
                  date={day.date}
                  maxTemp={day.day.maxtemp_c}
                  minTemp={day.day.mintemp_c}
                  condition={day.day.condition.text}
                  icon={day.day.condition.icon}
                  humidity={day.day.avghumidity}
                  windSpeed={day.day.maxwind_kph}
                  visibility={day.day.avgvis_km}
                  airQuality={day.day.air_quality}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
