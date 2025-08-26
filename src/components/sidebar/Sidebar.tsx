"use client";

import { sidebarLinks } from "@/constants/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const pathname = usePathname();


  return (
    <div
      className={`d-flex flex-column flex-shrink-0 p-2 bg-light ${styles.sidebar} ${
        isCollapsed ? styles.collapsed : styles.expanded
      }`}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3 px-2">
        {!isCollapsed && <strong>Admin</strong>}

        <button
          onClick={onToggle}
          className={`btn btn-outline-primary rounded-circle ${styles.toggleBtn}`}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <i className={`bi bi-${isCollapsed ? "arrow-right" : "arrow-left"}`}></i>
        </button>
      </div>

      {!isCollapsed && <hr />}

      {/* Navigation Links */}
      <ul className="nav nav-pills flex-column mb-auto">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href} className="nav-item">
              <Link
                href={link.href}
                className={`nav-link d-flex align-items-center ${isActive ? "active" : "link-dark"}`}
                aria-current={isActive ? "page" : undefined}
              >
                <i className={`bi bi-${link.icon} me-2 ${styles.iconMd}`}></i>
                {!isCollapsed && link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {!isCollapsed && <hr />}

      {/* Profile Section */}
      <div className="dropdown mb-3 px-2">
        <button
          type="button"
          className="d-flex align-items-center link-dark text-decoration-none dropdown-toggle bg-transparent border-0 p-0"
          id="dropdownUser"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="bi bi-person-workspace me-2"></i>
          {!isCollapsed && <strong>Admin</strong>}
        </button>
        <ul className="dropdown-menu text-small shadow" aria-labelledby="dropdownUser">
          <li><Link href="/profile" className="dropdown-item">Profile</Link></li>
          <li><Link href="/settings" className="dropdown-item">Settings</Link></li>
          <li><hr className="dropdown-divider" /></li>
          <li><Link href="/logout" className="dropdown-item">Sign out</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
