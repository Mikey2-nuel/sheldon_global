"use client";

import React, { useEffect, useState } from "react";
import UserDashboardLayout from "../pages/user-dashboard-layout/page";
import "../styles/my-investment-history.css";

type InvestmentRecord = {
  plan_type: string;
  amount: number;
  currency: string;
  percentage_profit: number;
  created_at: string;
  duration_days: number;
  status: "pending" | "confirmed" | "active" | "completed";
  daily_profit: number;
  total_profit: number;
};

export default function InvestmentHistory() {
  const [records, setRecords] = useState<InvestmentRecord[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedId =
      typeof window !== "undefined" ? localStorage.getItem("userId") : null;
    setUserId(storedId);

    const fetchHistory = async () => {
      if (!storedId) return;

      try {
        const res = await fetch(
          `http://localhost:8000/api/investment/history/${storedId}`
        );
        const data = await res.json();
        setRecords(data);
      } catch (err) {
        console.error("Failed to fetch investment history:", err);
      }
    };

    fetchHistory();
  }, []);

  const calculateEndDate = (start: string, duration: number) => {
    const startDate = new Date(start);
    startDate.setDate(startDate.getDate() + duration);
    return startDate.toISOString().split("T")[0];
  };

  const calculateDaysToEnd = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    const diff = Math.ceil(
      (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff < 0 ? 0 : diff;
  };

  const getUiStatus = (status: InvestmentRecord["status"]) => {
    if (status === "completed") return "Completed";
    if (status === "confirmed" || status === "active") return "Active";
    return "Pending";
  };

  // Sort records so Active investments appear first
  const sortedRecords = [...records].sort((a, b) => {
    const statusRank = (status: InvestmentRecord["status"]) =>
      getUiStatus(status) === "Active"
        ? 0
        : getUiStatus(status) === "Pending"
        ? 1
        : 2;
    return statusRank(a.status) - statusRank(b.status);
  });

  return (
    <UserDashboardLayout>
      <div className="investment-history-table">
        <h3>📊 My Investment History</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Payment Method</th>
                <th>Amount Invested</th>
                <th>Plan Type</th>
                <th>Profit %</th>
                <th>Daily Earnings</th>
                <th>Total Profit</th>
                <th>Activation Date</th>
                <th>End Date</th>
                <th>Days to End</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedRecords.map((record, index) => {
                const activationDate = record.created_at.split("T")[0];
                const endDate = calculateEndDate(
                  record.created_at,
                  record.duration_days
                );
                const daysToEnd = calculateDaysToEnd(endDate);
                const uiStatus = getUiStatus(record.status);

                return (
                  <tr key={index}>
                    <td>{record.currency}</td>
                    <td>{Number(record.amount).toFixed(2)} USDT</td>
                    <td>{record.plan_type}</td>
                    <td>{Number(record.percentage_profit).toFixed(2)}%</td>
                    <td>{Number(record.daily_profit).toFixed(2)} USDT</td>
                    <td>{Number(record.total_profit).toFixed(2)} USDT</td>
                    <td>{activationDate}</td>
                    <td>{endDate}</td>
                    <td>{daysToEnd}</td>
                    <td>{uiStatus}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </UserDashboardLayout>
  );
}
