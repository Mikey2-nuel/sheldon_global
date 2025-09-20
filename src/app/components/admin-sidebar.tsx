import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import "../styles/admin-sidebar.css";

type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

export default function AdminSidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    userManagement: false,
    currencyManagement: false,
    managePlans: false,
    sendMail: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/pages/signin");
  };

  const isMobile = typeof isOpen !== "undefined";

  return (
    <main>
      <div
        className={`sidebar-container ${
          isMobile ? "mobile-sidebar" : "desktop-sidebar"
        } ${isOpen ? "open" : ""}`}
      >
        <div className="sidebar-header">
          <h1>Sheldon Global</h1>
          {onClose && (
            <button className="back-button" onClick={onClose}>
              ←
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          <div className="link-chevron">
            <a href="#">
              Go to site
              <ChevronRightIcon className="nav-icon" />
            </a>
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>
            <Link href="/admin-overview" className="nav-link">
              Dashboard
              <ChevronRightIcon className="nav-icon" />
            </Link>
          </div>

          <div className="link-chevron2">
            <div
              className="menu-header"
              onClick={() => toggleSection("userManagement")}
            >
              <div className="logo-wrapper">
                <Image src="/profits.png" alt="" width={20} height={20} />
              </div>
              <div className="toggle-cont">
                <span>User Management</span>
                {expandedSections.userManagement ? (
                  <ChevronDownIcon className="nav-icon" />
                ) : (
                  <ChevronRightIcon className="nav-icon" />
                )}
              </div>
            </div>

            {expandedSections.userManagement && (
              <div className="submenu">
                <Link href="/all-users" className="submenu-link">
                  All Users
                </Link>
              </div>
            )}
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/money.png" alt="" width={20} height={20} />
            </div>
            <a href="/all-investments">
              Manage Investments
              <ChevronRightIcon className="nav-icon" />
            </a>
          </div>

          <div className="link-chevron2">
            <div
              className="menu-header"
              onClick={() => toggleSection("currencyManagement")}
            >
              <div className="logo-wrapper">
                <Image src="/profits.png" alt="" width={20} height={20} />
              </div>
              <div className="toggle-cont">
                <span>Currency Management</span>
                {expandedSections.currencyManagement ? (
                  <ChevronDownIcon className="nav-icon" />
                ) : (
                  <ChevronRightIcon className="nav-icon" />
                )}
              </div>
            </div>

            {expandedSections.currencyManagement && (
              <div className="submenu">
                <Link href="/view-currencies" className="submenu-link">
                  View Currencies
                </Link>
              </div>
            )}
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/cash-withdrawal.png" alt="" width={20} height={20} />
            </div>
            <Link href="/withdrawal-requests" className="submenu-link">
              Withdrawal Requests
              <ChevronRightIcon className="nav-icon" />
            </Link>
          </div>

          <div className="link-chevron2">
            <div
              className="menu-header"
              onClick={() => toggleSection("managePlans")}
            >
              <div className="logo-wrapper">
                <Image src="/profits.png" alt="" width={20} height={20} />
              </div>
              <div className="toggle-cont">
                <span>Manage Plans</span>
                {expandedSections.managePlans ? (
                  <ChevronDownIcon className="nav-icon" />
                ) : (
                  <ChevronRightIcon className="nav-icon" />
                )}
              </div>
            </div>

            {expandedSections.managePlans && (
              <div className="submenu">
                <Link href="/admin-add-plan" className="submenu-link">
                  Add Plan
                </Link>
                <Link href="/admin-all-plans" className="submenu-link">
                  All Plans
                </Link>
              </div>
            )}
          </div>

          <div className="link-chevron2">
            <div
              className="menu-header"
              onClick={() => toggleSection("sendMail")}
            >
              <div className="logo-wrapper">
                <Image src="/profits.png" alt="" width={20} height={20} />
              </div>
              <div className="toggle-cont">
                <span>Send Mail</span>
                {expandedSections.managePlans ? (
                  <ChevronDownIcon className="nav-icon" />
                ) : (
                  <ChevronRightIcon className="nav-icon" />
                )}
              </div>
            </div>

            {expandedSections.sendMail && (
              <div className="submenu">
                <Link href="/send-mail-to-all-users" className="submenu-link">
                  Send Mail To All Users
                </Link>
                <Link href="/send-mail-to-a-user" className="submenu-link">
                  Send Mail To A User
                </Link>
              </div>
            )}
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/user.png" alt="" width={18} height={18} />
            </div>
            <a href="/website-setting">
              Website Setting
              <ChevronRightIcon className="nav-icon" />
            </a>
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/user.png" alt="" width={18} height={18} />
            </div>
            <a href="/admin-account">
              Account
              <ChevronRightIcon className="nav-icon" />
            </a>
          </div>

          <div className="link-chevron">
            <div className="logo-wrapper">
              <Image src="/logout.png" alt="" width={18} height={18} />
            </div>
            <a onClick={handleLogout}>
              Logout
              <ChevronRightIcon className="nav-icon" />
            </a>
          </div>
        </nav>
      </div>
    </main>
  );
}
