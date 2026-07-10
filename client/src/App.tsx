import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import NegocioSistemaPage from "./pages/NegocioSistemaPage";
import AplicacionesPage from "./pages/AplicacionesPage";
import ServidoresPage from "./pages/ServidoresPage";
import BaseDatosPage from "./pages/BaseDatosPage";
import RedBalanceoPage from "./pages/RedBalanceoPage";
import SeguridadBdPage from "./pages/SeguridadBdPage";
import UsuariosPage from "./pages/UsuariosPage";
import AuditoriaPage from "./pages/AuditoriaPage";

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Home />
      </Route>
      <Route path="/forgot-password">
        <ForgotPassword />
      </Route>
      <Route path="/dashboard">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route path="/negocio-sistema">
        <DashboardLayout>
          <NegocioSistemaPage />
        </DashboardLayout>
      </Route>
      <Route path="/aplicaciones">
        <DashboardLayout>
          <AplicacionesPage />
        </DashboardLayout>
      </Route>
      <Route path="/servidores">
        <DashboardLayout>
          <ServidoresPage />
        </DashboardLayout>
      </Route>
      <Route path="/bases-datos">
        <DashboardLayout>
          <BaseDatosPage />
        </DashboardLayout>
      </Route>
      <Route path="/red-balanceo">
        <DashboardLayout>
          <RedBalanceoPage />
        </DashboardLayout>
      </Route>
      <Route path="/seguridad-bd">
        <DashboardLayout>
          <SeguridadBdPage />
        </DashboardLayout>
      </Route>
      <Route path="/usuarios">
        <DashboardLayout>
          <UsuariosPage />
        </DashboardLayout>
      </Route>
      <Route path="/auditoria">
        <DashboardLayout>
          <AuditoriaPage />
        </DashboardLayout>
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
