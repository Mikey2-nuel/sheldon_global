"use client";

import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import UserDashboardLayout from "../pages/user-dashboard-layout/page";
import "../styles/withdrawal-history.css";

type WithdrawalRecord = {
  id: number;
  user_id: number;
  wallet: string;
  amount: number;
  currency: string;
  status: "pending" | "confirmed" | "rejected";
  created_at: string;
};

export default function WithdrawalHistory() {
  const [user_Id, setUser_Id] = useState<number | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    console.log("storedToken:", storedToken);

    if (storedToken) {
      try {
        const decoded: { userId?: number; id?: number } =
          jwtDecode(storedToken);
        const extractedId = decoded.userId ?? decoded.id;

        if (extractedId && !isNaN(extractedId)) {
          setUser_Id(extractedId);
        }
      } catch (err) {
        console.error("Failed to decode token:", err);
        setError("Invalid token. Please log in again.");
      }
    }

    setToken(storedToken);
  }, []);

  useEffect(() => {
    async function fetchHistory() {
      try {
        if (!token) {
          setError("Authentication token missing. Please log in again.");
          return;
        }

        const res = await fetch(
          `http://localhost:8000/api/withdrawals/user/${user_Id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch withdrawal history");

        const data = await res.json();
        console.log("loaded data:", data);
        setWithdrawals(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    }

    if (user_Id) fetchHistory();
    console.log("Fetching history for user_Id:", user_Id);
  }, [user_Id]);

  return (
    <UserDashboardLayout>
      <div className="withdrawal-history-table">
        <h3>📤 Withdrawal History</h3>

        {loading && <p>Loading...</p>}

        {!loading && error && <p className="error">{error}</p>}

        {!loading && !error && withdrawals.length === 0 && (
          <p>No withdrawal history found.</p>
        )}

        {!loading && !error && withdrawals.length > 0 && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Withdrawal Method</th>
                  <th>Amount</th>
                  <th>From (Wallet)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {withdrawals.map((w) => (
                  <tr key={w.id}>
                    <td>{new Date(w.created_at).toLocaleString()}</td>
                    <td>{w.currency}</td>
                    <td>${Number(w.amount).toFixed(2)}</td>
                    <td className="ellipsis">{w.wallet}</td>
                    <td>
                      <span className={`status-badge ${w.status}`}>
                        {w.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </UserDashboardLayout>
  );
}
