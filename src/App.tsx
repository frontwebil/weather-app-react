import "./App.css";
import { Outlet } from "react-router-dom";
import { ThemeProvider } from "./components/context/theme-provider";
import { Header } from "./components/Header";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <div className="bg-gradient-to-br from-background to-muted">
          <Header />
          <main className="min-h-screen container mx-auto px-4 py-8">
            <Outlet />
          </main>
          <footer className="border-t backdrop-blur py-12 supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 text-center">
              <a href="https://github.com/frontwebil?tab=repositories">
                Made by Ilyhaha ©
              </a>
            </div>
          </footer>
        </div>
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}