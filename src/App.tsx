import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navigation from "./components/Navigation";
import { authService } from "./services/authService";
import { Home } from "./pages/Home";
// Importar páginas de Caffito Agro
import AnimalsPage from "./pages/AnimalsPage";
import WeightsPage from "./pages/WeightsPage";
import ProductsPage from "./pages/ProductsPage";
import DietsPage from "./pages/DietsPage";
import HealthPage from "./pages/HealthPage";
import ReproductionPage from "./pages/ReproductionPage";
import CorralsPage from "./pages/CorralsPage";
import DietHistoryPage from "./pages/DietHistoryPage";
import LoginPage from "./pages/LoginPage";

// Componente para proteger rutas
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return authService.isAuthenticated() ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" replace />
  );
};

// Wrapper component to handle location
const AppContent: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="min-h-screen bg-gray-100">
      {pathname !== "/login" && <Navigation />}
      <main className="max-w-full mx-auto py-6 sm:px-6 lg:px-8 overflow-x-auto">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          <Route
            path="productos"
            element={
              <PrivateRoute>
                <ProductsPage />
              </PrivateRoute>
            }
          />

          {/* Rutas de Caffito Agro */}
          <Route
            path="/agro/animales"
            element={
              <PrivateRoute>
                <AnimalsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/pesos"
            element={
              <PrivateRoute>
                <WeightsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/productos"
            element={
              <PrivateRoute>
                <ProductsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/dietas"
            element={
              <PrivateRoute>
                <DietsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/sanidad"
            element={
              <PrivateRoute>
                <HealthPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/reproduccion"
            element={
              <PrivateRoute>
                <ReproductionPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/corrales"
            element={
              <PrivateRoute>
                <CorralsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/agro/historial-dietas"
            element={
              <PrivateRoute>
                <DietHistoryPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Toaster position="top-right" />
      <AppContent />
    </Router>
  );
};

export default App;
