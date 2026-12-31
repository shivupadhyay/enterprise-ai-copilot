import React, { useEffect, useState } from "react";
import "./DashboardPage.css";
import { getCurrentUser, type RegisteredUser } from "../services/authService";
import Sidebar from "../components/Sidebar";

interface DashboardProps {
  token: string;
  onLogout: () => void;
}

const DashboardPage = ({ token, onLogout }: DashboardProps) => {
  const [user, setUser] = useState<RegisteredUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getCurrentUser(token);
        setUser(userData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch user details",
        );
      }
    };
    fetchUser();
  }, [token]);

  if (error) {
    return (
      <main style={{ padding: "40px" }}>
        <p role="alert">{error}</p>
        <button onClick={onLogout}>Back to Login</button>
      </main>
    );
  }
  if (!user) {
    return <p>Loading Dashboard...</p>;
  }

  return (
    <>
      <h1>Enterprise AI Operations Copilot</h1>

      <div className="welcome-card">
        <h2>Welcome, {user.name}!</h2>
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
      </div>
    </>
  );
};

export default DashboardPage;
