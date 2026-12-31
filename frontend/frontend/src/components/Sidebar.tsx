import React from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  onLogout: () => void;
}
const Sidebar = ({ onLogout }: SidebarProps) => {
  return (
    <aside className="dashboard-sidebar">
      <h2>OPERATIONS.AI</h2>

      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/chat">AI Chat</NavLink>
        <span>Documents</span>
        <span>Knowledge Base</span>
        <span>Workflows</span>
        <span>Settings</span>
      </nav>

      <button onClick={onLogout}>Logout</button>
    </aside>
  );
};

export default Sidebar;
