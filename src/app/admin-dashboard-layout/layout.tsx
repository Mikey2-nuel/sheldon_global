"use client";
import AdminSidebar from "../components/admin-sidebar";
import Header from "../components/account-header";
import "../styles/admin-dashboard-layout.css";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="nav-dashboard-container">
      <div className="dashboard-container">
        <aside className="sidebar desktop-sidebar">
          <AdminSidebar />
        </aside>
        <main className="main-panel-cont">
          <Header />
          <div className="main-panel">{children}</div>
        </main>
      </div>
    </div>
  );
}
