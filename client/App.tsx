import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import { AuthProvider } from "./hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CarsList from "./pages/CarsList";
import CarForm from "./pages/CarForm";
import CarDetail from "./pages/CarDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/voitures"
                element={
                  <ProtectedRoute>
                    <CarsList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voitures/nouveau"
                element={
                  <ProtectedRoute>
                    <CarForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voitures/:id"
                element={
                  <ProtectedRoute>
                    <CarDetail />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voitures/:id/editer"
                element={
                  <ProtectedRoute>
                    <CarForm />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
