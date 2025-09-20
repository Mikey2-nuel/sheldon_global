"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { UserIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import AdminSidebar from "./admin-sidebar";
import Sidebar from "./sidebar";
import "../styles/account-header.css";

type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_pic?: string;
  role: "user" | "admin";
};

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  // ✅ Fetch user on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) return;

    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/user/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch user");

        const users: User[] = await res.json();
        const currentUser = users.find((u) => u.id === Number(userId));
        if (currentUser) setUser(currentUser);
      } catch (err) {
        console.error("User fetch error:", err);
      }
    };

    fetchUser();
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      const clickedOutsideDropdown =
        dropdownRef.current && !dropdownRef.current.contains(target);

      const clickedOutsideSidebar =
        sidebarRef.current && !sidebarRef.current.contains(target);

      if (clickedOutsideDropdown) {
        setDropdownOpen(false);
      }

      if (sidebarOpen && clickedOutsideSidebar) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/pages/signin";
  };

  return (
    <main className="header-et-hamburger">
      <header className="header-container">
        <div className="header-greeting">
          {/* Hamburger visible only on small screens */}
          <button className="hamburger" onClick={toggleSidebar}>
            <span />
            <span />
            <span />
          </button>
          <h2 className="header-head">
            Welcome{user ? `, ${user.first_name}!` : "!"}
          </h2>
          <span className="span">👋</span>
        </div>

        {user && (
          <div className="user-icon-name-status" ref={dropdownRef}>
            {user.profile_pic ? (
              <Image
                src={`http://localhost:8000${user.profile_pic}`}
                alt="Profile"
                width={32}
                height={32}
                className="profile-pic"
              />
            ) : (
              <UserIcon
                className="fallback-icon sub-nav-icon"
                width={25}
                height={25}
              />
            )}

            <div className="user-icon-name">
              <span className="cap">connected</span>
              <button
                className="user-name-action"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                <p>{`${user.first_name} ${user.last_name}`}</p>
                <ChevronDownIcon className="nav-icon" width={16} height={16} />
              </button>

              {dropdownOpen && (
                <div className="dropdown-menu">
                  <ul>
                    <li>
                      <Link href="/account">View Profile</Link>
                    </li>
                    <li>
                      <Link href="/account">Settings</Link>
                    </li>
                    <li onClick={handleLogout}>Logout</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
      {/* Sidebar Component */}
      {sidebarOpen && (
        <div ref={sidebarRef}>
          {user?.role === "admin" ? (
            <AdminSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
          ) : (
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
          )}
        </div>
      )}
    </main>
  );
}
