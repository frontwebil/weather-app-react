import type { Coordinates } from "@/api/types";
import { useEffect, useState } from "react";

type GeolocationState = {
  coordinates: Coordinates | null;
  error: string | null;
  isLoading: boolean;
};

const fallbackCoordinates: Coordinates = {
  lat: 49.589542,
  lon: 34.551273,
};

export function useGeolocation() {
  const [locationData, setLocationData] = useState<GeolocationState>({
    coordinates: null,
    error: null,
    isLoading: true,
  });

  const getLocation = () => {
    setLocationData((prev) => ({ ...prev, isLoading: true, error: null }));

    if (!navigator.geolocation) {
      setLocationData({
        coordinates: fallbackCoordinates,
        error: "Геолокація не підтримується в вашому браузері",
        isLoading: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationData({
          coordinates: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          error: null,
          isLoading: false,
        });
      },
      (error) => {
        let errorMessage: string;
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Доступ до геолокації заборонено. Будь ласка, дозвольте доступ.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Інформація про місцезнаходження недоступна.";
            break;
          case error.TIMEOUT:
            errorMessage = "Час очікування відповіді геолокації вичерпано.";
            break;
          default:
            errorMessage = "Сталася невідома помилка.";
        }
        setLocationData({
          coordinates: fallbackCoordinates,
          error: errorMessage,
          isLoading: false,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return {
    ...locationData,
    getLocation,
  };
}
