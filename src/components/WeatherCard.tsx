import { Card, CardContent } from "@/components/ui/card";
import { Cloud, Droplets, Wind, Eye } from "lucide-react";

interface WeatherCardProps {
  date: string;
  maxTemp: number;
  minTemp: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  airQuality?: {
    pm2_5: number;
    pm10: number;
  };
}

export const WeatherCard = ({
  date,
  maxTemp,
  minTemp,
  condition,
  icon,
  humidity,
  windSpeed,
  visibility,
  airQuality,
}: WeatherCardProps) => {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getAirQualityStatus = (pm25: number) => {
    if (pm25 <= 12) return { status: 'Good', color: 'text-green-600' };
    if (pm25 <= 35.4) return { status: 'Moderate', color: 'text-yellow-600' };
    if (pm25 <= 55.4) return { status: 'Unhealthy for Sensitive', color: 'text-orange-600' };
    return { status: 'Unhealthy', color: 'text-red-600' };
  };

  const airQualityInfo = airQuality ? getAirQualityStatus(airQuality.pm2_5) : null;

  return (
    <Card className="bg-gradient-to-br from-weather-gradient-start to-weather-gradient-end border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="text-center mb-4">
          <p className="text-sm font-medium text-foreground/80 mb-2">{formatDate(date)}</p>
          <img
            src={`https:${icon}`}
            alt={condition}
            className="w-20 h-20 mx-auto mb-2"
          />
          <p className="text-lg font-semibold text-foreground mb-2">{condition}</p>
        </div>

        <div className="flex justify-center gap-6 mb-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">{Math.round(maxTemp)}°</p>
            <p className="text-xs text-foreground/70">High</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">{Math.round(minTemp)}°</p>
            <p className="text-xs text-foreground/70">Low</p>
          </div>
        </div>

        <div className="space-y-2 border-t border-foreground/10 pt-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-foreground/70" />
              <span className="text-foreground/80">Humidity</span>
            </div>
            <span className="font-medium text-foreground">{humidity}%</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-foreground/70" />
              <span className="text-foreground/80">Wind</span>
            </div>
            <span className="font-medium text-foreground">{windSpeed} km/h</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-foreground/70" />
              <span className="text-foreground/80">Visibility</span>
            </div>
            <span className="font-medium text-foreground">{visibility} km</span>
          </div>

          {airQualityInfo && (
            <div className="flex items-center justify-between text-sm pt-2 border-t border-foreground/10">
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-foreground/70" />
                <span className="text-foreground/80">Air Quality</span>
              </div>
              <span className={`font-medium ${airQualityInfo.color}`}>
                {airQualityInfo.status}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
