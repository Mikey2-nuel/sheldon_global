"use client";
import Sidebar from "@/app/components/sidebar";
import Header from "@/app/components/account-header";
import "../../styles/user-dashboard-layout.css";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="nav-dashboard-container">
      <div className="dashboard-container">
        {/* Desktop Sidebar */}
        <aside className="sidebar desktop-sidebar">
          <Sidebar />
        </aside>

        {/* Main Panel */}
        <main className="main-panel-cont">
          <Header />
          <div className="main-panel">{children}</div>
        </main>
      </div>
    </div>
  );
}
