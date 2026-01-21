// client/src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import LoggedInLayout from "./components/LoggedInLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Page components
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import ScreeningPage from "./pages/ScreeningPage";
import ProgressReportsPage from "./pages/ProgressReportsPage";
import SettingsPage from "./pages/SettingsPage"; // <-- IMPORT THE NEW PAGE

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes use the MainLayout (with Navbar) */}
        <Route path="/" element={<MainLayout><h1>Welcome to Autism Care Platform</h1></MainLayout>} />
        <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
        <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />

        {/* Protected Routes use the new LoggedInLayout (with Sidebar) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <LoggedInLayout>
                <DashboardPage />
              </LoggedInLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <LoggedInLayout>
                <ProfilePage />
              </LoggedInLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/screening"
          element={
            <ProtectedRoute>
              <LoggedInLayout>
                <ScreeningPage />
              </LoggedInLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <LoggedInLayout>
                <ProgressReportsPage />
              </LoggedInLayout>
            </ProtectedRoute>
          }
        />
        {/* ADD THE FINAL ROUTE */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <LoggedInLayout>
                <SettingsPage />
              </LoggedInLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;