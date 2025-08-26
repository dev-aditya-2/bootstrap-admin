"use client";

import React, { useState, useEffect } from "react";
import Topbar from "../navbar/Topbar";
import BootstrapLoader from "./BootstrapLoader";
import Sidebar from "../sidebar/Sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Auto-collapse on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarCollapsed(true);
      } else {
        setIsSidebarCollapsed(false);
      }
    };

    // Set initial state
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <BootstrapLoader />
      <Topbar />
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar-container ps-0" style={{ 
            width: isSidebarCollapsed ? "60px" : "250px",
            transition: "width 0.3s ease"
          }}>
            <Sidebar 
              isCollapsed={isSidebarCollapsed} 
              onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
          </div>
          <div className="main-container" style={{ 
            width: `calc(100% - ${isSidebarCollapsed ? "60px" : "250px"})`,
            transition: "width 0.3s ease"
          }}>
            <main className="ms-sm-auto px-4">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

