"use client";

import Link from "next/link";
import React from "react";
import SearchBox from "../common/searchBox";

const Topbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link href="/dashboard" className="navbar-brand">
          Admin Panel
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <SearchBox />
            </li>
            <li className="nav-item">
              <Link href="/profile" className="nav-link">
                Profile
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/settings" className="nav-link">
                Settings
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/help" className="nav-link">
                Help
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Topbar;
