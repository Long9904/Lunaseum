import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/super-admin/pages/DashboardPage";
import MuseumsPage from "./features/super-admin/pages/MuseumsPage";
import AccountsPage from "./features/super-admin/pages/AccountsPage";
import RolesPage from "./features/super-admin/pages/RolesPage";
import MuseumInfoPage from "./features/museum-admin/pages/MuseumInfoPage";
import ArtifactsPage from "./features/museum-admin/pages/ArtifactsPage";
import AreasPage from "./features/museum-admin/pages/AreasPage";
import StatisticsPage from "./features/museum-admin/pages/StatisticsPage";
import ExhibitionsPage from "./features/museum-admin/pages/ExhibitionsPage";
import InteractionsPage from "./features/museum-admin/pages/InteractionsPage";
import SettingsPage from "./features/museum-admin/pages/SettingsPage";
import VisitorPage from "./features/visitor/VisitorPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          
          {/* Super Admin Routes */}
          <Route path="/super-admin" element={<DashboardPage />} />
          <Route path="/super-admin/museums" element={<MuseumsPage />} />
          <Route path="/super-admin/accounts" element={<AccountsPage />} />
          <Route path="/super-admin/roles" element={<RolesPage />} />
          
          {/* Museum Admin Routes */}
          <Route path="/museum/:museumId" element={<MuseumInfoPage />} />
          <Route path="/museum/:museumId/artifacts" element={<ArtifactsPage />} />
          <Route path="/museum/:museumId/areas" element={<AreasPage />} />
          <Route path="/museum/:museumId/exhibitions" element={<ExhibitionsPage />} />
          <Route path="/museum/:museumId/statistics" element={<StatisticsPage />} />
          <Route path="/museum/:museumId/interactions" element={<InteractionsPage />} />
          <Route path="/museum/:museumId/settings" element={<SettingsPage />} />
          
          {/* Visitor Routes */}
          <Route path="/visitor" element={<VisitorPage />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
