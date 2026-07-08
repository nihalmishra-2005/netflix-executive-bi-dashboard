import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FilterProvider } from "./context/FilterContext";
import AppLayout from "./components/layout/AppLayout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Insights from "./pages/Insights";
import Reports from "./pages/Reports";
import AboutDataset from "./pages/AboutDataset";

/**
 * App — top-level route table. FilterProvider wraps everything so the
 * global filter state (used by Dashboard/Analytics/Insights) survives
 * navigation between pages instead of resetting.
 */
export default function App() {
  return (
    <FilterProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/about" element={<AboutDataset />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FilterProvider>
  );
}
