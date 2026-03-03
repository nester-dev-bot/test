import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { LandingPage } from "@/pages/landing";
import { DashboardPage } from "@/pages/dashboard";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          {/* TODO: Add more routes (e.g. /login, /projects, /settings). */}
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
