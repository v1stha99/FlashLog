import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, BarChart2, Settings } from 'lucide-react';

export const Navigation: React.FC = () => {
  return (
    <nav className="bottom-nav mt-auto">
      <NavLink 
        to="/" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        end
      >
        <Activity size={24} />
        <span>Log</span>
      </NavLink>
      <NavLink 
        to="/dashboard" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <BarChart2 size={24} />
        <span>Dashboard</span>
      </NavLink>
      <NavLink 
        to="/settings" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Settings size={24} />
        <span>Settings</span>
      </NavLink>
    </nav>
  );
};
