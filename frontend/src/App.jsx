import usePublicTheme from "./pages/LandingPage/usePublicTheme";
import { ThemeToggle } from "./components/Navigation/PublicNavbar";
import { FiMenu } from "react-icons/fi";
import AboutPage from "./pages/About/AboutPage";
import WhyForgeFlowPage from "./pages/WhyForgeFlow/WhyForgeFlowPage";
import { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
import LandingPage from "./pages/LandingPage/LandingPage";


import HowItWorksPage from "./pages/HowItWorks/HowItWorksPage";
import PricingPage from "./pages/Pricing/PricingPage";
import ContactPage from "./pages/Contact/ContactPage";
import PrivacyPolicyPage from "./pages/Legal/PrivacyPolicyPage";
import TermsPage from "./pages/Legal/TermsPage";
import Workspace from "./pages/Workspace/Workspace";
import NewPost from "./pages/Newpost/NewPost";
import CustomPost from "./pages/Custompost/CustomPost";
import ContentLibrary from "./pages/ContentLibrary/ContentLibrary";
import Schedule from "./pages/Schedule/Schedule";
import Settings from "./pages/Setting/Settings";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import { Toaster } from "react-hot-toast";

function App() {
  const location = useLocation();



  const publicRoutes = [
    "/",
    "/about",
    "/why",
    "/why-how",
    "/how-it-works",
    "/pricing",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
    "/register",
  ];

  const hideSidebar = publicRoutes.includes(location.pathname);
  return <AppShell key={hideSidebar ? "public" : "workspace"} hideSidebar={hideSidebar} />;
}

function AppShell({ hideSidebar }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = usePublicTheme();

  return (
    <div className={hideSidebar ? "min-h-screen" : "ff-landing-theme ff-workspace min-h-screen"} data-theme={hideSidebar ? undefined : theme}>
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "var(--ff-surface, #202225)",
            color: "var(--ff-fg, #fff)",
            border: "1px solid var(--ff-border-color, #444)",
          },
        }}
      />
      
      {!hideSidebar && (
        <Sidebar theme={theme} onToggleTheme={toggleTheme} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}

      <main
        className={
          hideSidebar
            ? "min-h-screen"
            : "min-h-screen min-w-0 px-4 py-5 sm:px-6 lg:ml-64 lg:px-9 lg:py-9"
        }
      >
        {!hideSidebar && (
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <button type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation" className="flex items-center gap-3 py-2 text-xl font-bold tracking-tight">
              <FiMenu /><span>Forge<span className="text-[var(--ff-accent-text)]">Flow</span></span>
            </button>
            <ThemeToggle theme={theme} onToggleTheme={toggleTheme} />
          </div>
        )}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/why" element={<WhyForgeFlowPage />} />
          <Route path="/why-how" element={<Navigate to="/why" replace />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/workspace"
            element={
              <ProtectedRoute>
                <Workspace />
              </ProtectedRoute>
            }
          />

          <Route
            path="/new-post"
            element={
              <ProtectedRoute>
                <NewPost />
              </ProtectedRoute>
            }
          />

          <Route
            path="/new-post/:postId"
            element={
              <ProtectedRoute>
                <NewPost />
              </ProtectedRoute>
            }
          />

          <Route
            path="/custom-post"
            element={
              <ProtectedRoute>
                <CustomPost />
              </ProtectedRoute>
            }
          />

          <Route
            path="/content-library"
            element={
              <ProtectedRoute>
                <ContentLibrary />
              </ProtectedRoute>
            }
          />

          <Route
            path="/schedule"
            element={
              <ProtectedRoute>
                <Schedule />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
