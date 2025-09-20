import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import "../styles/sidebar.css";

type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/pages/signin");
  };

    const isMobile = typeof isOpen !== "undefined";

  return (
    <main>
    <div
      className={`sidebar-container ${isMobile ? "mobile-sidebar" : "desktop-sidebar"} ${
        isOpen ? "open" : ""
      }`}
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
          <Link href="/pages/user-dashboard" className="nav-link">
            Dashboard
            <ChevronRightIcon className="nav-icon" />
          </Link>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image src="/profits.png" alt="" width={20} height={20} />
          </div>
          <a href="/invest">
            Invest
            <ChevronRightIcon className="nav-icon" />
          </a>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image src="/money.png" alt="" width={20} height={20} />
          </div>
          <a href="/my-investment-history">
            Investments
            <ChevronRightIcon className="nav-icon" />
          </a>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image src="/cash-withdrawal.png" alt="" width={20} height={20} />
          </div>
          <a href="/withdrawal">
            Withdrawal
            <ChevronRightIcon className="nav-icon" />
          </a>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image src="/refund.png" alt="" width={20} height={20} />
          </div>
          <a href="/withdrawal-history">
            Withdrawal history
            <ChevronRightIcon className="nav-icon" />
          </a>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image
              src="/affiliate-marketing.png"
              alt=""
              width={20}
              height={20}
            />
          </div>
          <a href="/referral">
            Referral
            <ChevronRightIcon className="nav-icon" />
          </a>
        </div>
        <div className="link-chevron">
          <div className="logo-wrapper">
            <Image src="/user.png" alt="" width={18} height={18} />
          </div>
          <a href="/account">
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
