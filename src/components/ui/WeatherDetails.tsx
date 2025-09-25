import type { RootState } from "@/main";
import { Compass, Gauge, Sunrise, Sunset } from "lucide-react";
import { useSelector } from "react-redux";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

export function WeatherDetails() {
  const { current } = useSelector((store: RootState) => store.weatherSlice);
  if (!current) return null;
  const { wind, main, sys } = current;

  const getWindDirection = (degree: number): string => {
    const directions = [
      "Пн",
      "Пн-Сх",
      "Сх",
      "Пд-Сх",
      "Пд",
      "Пд-Зх",
      "Зх",
      "Пн-Зх",
    ];
    const index = Math.round(degree / 45) % 8;
    return directions[index];
  };

  const formatTime = (time: number) => {
    return format(new Date(time * 1000), "h:mm a");
  };

  const details = [
    {
      title: "Схід сонця",
      value: formatTime(sys.sunrise),
      icon: Sunrise,
      color: "text-orange-500",
    },
    {
      title: "Захід сонця",
      value: formatTime(sys.sunrise),
      icon: Sunset,
      color: "text-blue-500",
    },
    {
      title: "Напрямок вітру",
      value: getWindDirection(wind.deg),
      icon: Compass,
      color: "text-green-500",
    },
    {
      title: "Тиск",
      value: main.pressure,
      icon: Gauge,
      color: "text-purple-500",
    },
  ];

  return (
    <Card className="max-w-full lg:max-w-5/12 w-full">
      <CardHeader>
        <CardTitle>Деталі погоди</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2">
          {details.map((detail) => (
            <div
              className="flex items-center gap-3 rounded-lg border p-4"
              key={detail.title}
            >
              <detail.icon className={`h-5 w-5 ${detail.color}`} />
              <div className="">
                <p className="text-sm font-medium leading-none">
                  {detail.title}
                </p>
                <p className="text-sm text-muted-foreground">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
