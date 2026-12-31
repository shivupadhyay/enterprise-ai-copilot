import { useState } from "react";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import ChatPage from "./pages/ChatPage";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

function AppRoutes() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = (token: string) => {
    setAccessToken(token);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setAccessToken(null);
    navigate("/login");
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          accessToken ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage onLogin={handleLogin} />
          )
        }
      />
      <Route path="/register" element={<RegistrationPage />} />
      <Route element={<ProtectedRoute token={accessToken} />}>
        <Route element={<DashboardLayout onLogout={handleLogout} />}>
          <Route
            path="/dashboard"
            element={
              <DashboardPage token={accessToken!} onLogout={handleLogout} />
            }
          />
          <Route
            path="/chat"
            element={
              <ChatPage token={accessToken!} />
            }
          />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
