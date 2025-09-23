"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import "../styles/all-investments.css";

type InvestmentRecord = {
  email: string;
  planType: string;
  paymentMethod: string;
  dailyProfit: number;
  totalProfit: number;
  activationDate: string;
  endDate: string;
  daysToEnd: number;
  amountInvested: number;
  status: "pending" | "confirmed" | "active" | "completed";
  orderId: string;
  uiStatus: "Pending" | "Active" | "Inactive";
};

const INVESTMENTS_PER_PAGE = 10;

export default function AllInvestmentsTable() {
  const [investments, setInvestments] = useState<InvestmentRecord[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchInvestments = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/investment/admin/all-investments");
      const data = await res.json();
      const today = new Date();

      const enriched = data.map((inv: any) => {
        const activationDate = new Date(inv.created_at);
        const endDate = new Date(activationDate);
        endDate.setDate(activationDate.getDate() + inv.duration_days);

        const daysToEnd = Math.max(
          0,
          Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
        );

        const uiStatus =
          inv.status === "completed"
            ? "Inactive"
            : inv.status === "confirmed" || inv.status === "active"
            ? "Active"
            : "Pending";

        return {
          email: inv.email,
          planType: inv.plan_type,
          paymentMethod: inv.currency,
          dailyProfit: parseFloat(inv.daily_profit),
          totalProfit: parseFloat(inv.total_profit),
          activationDate: activationDate.toISOString().split("T")[0],
          endDate: endDate.toISOString().split("T")[0],
          daysToEnd,
          amountInvested: parseFloat(inv.amount),
          status: inv.status,
          uiStatus,
          orderId: inv.order_id,
        };
      });

      // Sort so Active investments appear first
const sorted = enriched.sort(
  (a: InvestmentRecord, b: InvestmentRecord) => {
    const rank = (status: InvestmentRecord["status"]) =>
      status === "active" || status === "confirmed" ? 0 :
      status === "pending" ? 1 : 2;
    return rank(a.status) - rank(b.status);
  }
);

      setInvestments(sorted);
    } catch (err) {
      console.error("Failed to fetch admin investments:", err);
    }
  };

  useEffect(() => {
    fetchInvestments();
  }, []);

  const toggleStatus = async (orderId: string, currentStatus: string) => {
    const newStatus = currentStatus === "Active" ? "pending" : "confirmed";
    try {
      await fetch(`http://localhost:8000/api/investment/update-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      await fetchInvestments();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const totalPages = Math.ceil(investments.length / INVESTMENTS_PER_PAGE);
  const paginatedInvestments = investments.slice(
    (currentPage - 1) * INVESTMENTS_PER_PAGE,
    currentPage * INVESTMENTS_PER_PAGE
  );

  return (
    <AdminDashboardLayout>
      <div className="all-investments-table-container">
        <h3>📈 All Investments</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Plan Type</th>
                <th>Payment Method</th>
                <th>Daily Profit</th>
                <th>Total Profit</th>
                <th>Activation Date</th>
                <th>End Date</th>
                <th>Days to End</th>
                <th>Amount Invested</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedInvestments.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ textAlign: "center", padding: "1rem" }}>
                    No data available
                  </td>
                </tr>
              ) : (
                paginatedInvestments.map((inv, index) => (
                  <tr key={index}>
                    <td>{inv.email}</td>
                    <td>{inv.planType}</td>
                    <td>{inv.paymentMethod}</td>
                    <td>${inv.dailyProfit.toFixed(2)}</td>
                    <td>${inv.totalProfit.toFixed(2)}</td>
                    <td>{inv.activationDate}</td>
                    <td>{inv.endDate}</td>
                    <td>{inv.daysToEnd}</td>
                    <td>${inv.amountInvested.toFixed(2)}</td>
                    <td className={`status ${inv.status.toLowerCase()}`}>
                      {inv.uiStatus}
                    </td>
                    <td>
                      <button onClick={() => toggleStatus(inv.orderId, inv.uiStatus)}>
                        {inv.uiStatus === "Active" ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={currentPage === i + 1 ? "active" : ""}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </AdminDashboardLayout>
  );
}
