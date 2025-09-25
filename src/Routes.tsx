import { createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { WeatherDashboard } from "./pages/weather-dashboard";
import { CityPage } from "./pages/city-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <WeatherDashboard />,
      },
      {
        path: "/city/:cityName",
        element: <CityPage />,
      },
    ],
  },
]);
