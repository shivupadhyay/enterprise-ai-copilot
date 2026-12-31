import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../pages/DashboardPage.css";

interface DashboardLayoutProps {
  onLogout: () => void;
}
const DashboardLayout = ({ onLogout }: DashboardLayoutProps) => {
  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={onLogout} />

      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
