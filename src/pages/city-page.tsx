import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CurrentWeather } from "@/components/ui/CurrentWeather";
import HourlyTemperature from "@/components/ui/HourlyTemperature";
import WeatherSkeleton from "@/components/ui/loading-skeleton";
import { WeatherDetails } from "@/components/ui/WeatherDetails";
import { WeatherForecast } from "@/components/ui/WeatherForecast";
import { useFavorite } from "@/hooks/useFavorite";
import { useForecastQuery, useWeatherQuery } from "@/hooks/useWeather";
import type { RootState } from "@/main";
import { AlertTriangle, Star } from "lucide-react";
import { useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";

export function CityPage() {
  const [searchParams] = useSearchParams();
  const params = useParams();
  const { current } = useSelector((store: RootState) => store.weatherSlice);

  const lat = parseFloat(searchParams.get("lat") || "0");
  const lon = parseFloat(searchParams.get("lon") || "0");

  const { favorites, toggleFavorite } = useFavorite();
  const isFavorite = favorites.some(
    (fav) => fav.lat === lat && fav.lon === lon
  );

  const coordinates = { lat, lon };

  const forecastQuery = useForecastQuery(coordinates);
  const weatherQuery = useWeatherQuery(coordinates);

  if (weatherQuery.error || forecastQuery.error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Помилка </AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>Помилка при завантаженні данних , спробуйте пізніше</p>
        </AlertDescription>
      </Alert>
    );
  }

  if (!current || !params.cityName) {
    return <WeatherSkeleton />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">
          {params.cityName} , {current?.sys.country}
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() =>
            toggleFavorite.mutate({
              name: params.cityName!,
              lat,
              lon,
              country: current?.sys.country,
              state: undefined,
            })
          }
        >
          <Star
            className={`h-6 w-6 ${
              isFavorite ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
            }`}
          />
        </Button>
      </div>

      <div className="grid gap-6">
        <div className="flex flex-col gap-4 lg:flex-row">
          <CurrentWeather data={current} locationName={params.cityName} />

          <HourlyTemperature />
        </div>
        <div className="flex flex-col gap-4 lg:flex-row items-start">
          <WeatherDetails />
          <WeatherForecast />
        </div>
      </div>
    </div>
  );
}
