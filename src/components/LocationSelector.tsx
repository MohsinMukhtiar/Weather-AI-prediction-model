import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface LocationSelectorProps {
  selectedCountry: string;
  selectedCity: string;
  onCountryChange: (country: string) => void;
  onCityChange: (city: string) => void;
}

const countries = [
  { name: "United States", code: "US" },
  { name: "United Kingdom", code: "GB" },
  { name: "Canada", code: "CA" },
  { name: "Australia", code: "AU" },
  { name: "Germany", code: "DE" },
  { name: "France", code: "FR" },
  { name: "Japan", code: "JP" },
  { name: "India", code: "IN" },
  { name: "Brazil", code: "BR" },
  { name: "China", code: "CN" },
  { name: "Italy", code: "IT" },
  { name: "Spain", code: "ES" },
  { name: "Russia", code: "RU" },
  { name: "Mexico", code: "MX" },
  { name: "South Africa", code: "ZA" },
  { name: "New Zealand", code: "NZ" },
  { name: "Singapore", code: "SG" },
  { name: "South Korea", code: "KR" },
  { name: "Turkey", code: "TR" },
  { name: "Saudi Arabia", code: "SA" },
];

const citiesByCountry: Record<string, string[]> = {
  US: ["New York", "Los Angeles", "Chicago", "Houston", "Miami"],
  GB: ["London", "Manchester", "Birmingham", "Liverpool", "Edinburgh"],
  CA: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
  AU: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
  DE: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
  FR: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice"],
  JP: ["Tokyo", "Osaka", "Yokohama", "Nagoya", "Sapporo"],
  IN: ["Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai"],
  BR: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza"],
  CN: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu"],
  IT: ["Rome", "Milan", "Naples", "Turin", "Florence"],
  ES: ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao"],
  RU: ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan"],
  MX: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana"],
  ZA: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth"],
  NZ: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Dunedin"],
  SG: ["Singapore"],
  KR: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon"],
  TR: ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya"],
  SA: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
};

export const LocationSelector = ({
  selectedCountry,
  selectedCity,
  onCountryChange,
  onCityChange,
}: LocationSelectorProps) => {
  const handleCountryChange = (value: string) => {
    onCountryChange(value);
    onCityChange(""); 
  };

  const cities = selectedCountry ? citiesByCountry[selectedCountry] : [];

  return (
    <div className="p-6 max-w-xl mx-auto">
      
      <div className="flex justify-center mb-6">
  <img
    src="/favicon.ico"  
    alt="Simple Predictor Logo"
    width={200}    
    height={80}   
  />
</div>

      {/* Location Selectors */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="country" className="text-sm font-medium">
            Select Country
          </Label>
          <Select value={selectedCountry} onValueChange={handleCountryChange}>
            <SelectTrigger id="country" className="bg-card">
              <SelectValue placeholder="Choose a country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="city" className="text-sm font-medium">
            Select City
          </Label>
          <Select
            value={selectedCity}
            onValueChange={onCityChange}
            disabled={!selectedCountry}
          >
            <SelectTrigger id="city" className="bg-card">
              <SelectValue placeholder="Choose a city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

 export const App = () => {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  return (
    <LocationSelector
      selectedCountry={country}
      selectedCity={city}
      onCountryChange={setCountry}
      onCityChange={setCity}
    />
  );
};
