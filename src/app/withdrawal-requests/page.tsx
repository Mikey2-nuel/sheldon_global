"use client";

import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import "../styles/withdrawal-requests.css";

type WithdrawalRequest = {
  id: number;
  user_id: number;
  wallet: string;
  amount: number;
  currency: string
  status: "pending" | "confirmed" | "rejected";
  date: string;
};

const REQUESTS_PER_PAGE = 10;

export default function AllWithdrawalRequestsTable() {
  const [requests, setRequests] = useState<WithdrawalRequest[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/withdrawals");
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      toast.error("Failed to load withdrawal requests.");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id: number, action: "approve" | "reject") => {
    try {
      const res = await fetch(`http://localhost:8000/api/withdrawals/${id}/${action}`, {
        method: "POST",
      });
      if (res.ok) {
        toast.success(`Request ${action}d successfully.`);
        fetchRequests(); // Refresh list
      } else {
        toast.error("Action failed.");
      }
    } catch {
      toast.error("Network error.");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const totalPages = Math.ceil(requests.length / REQUESTS_PER_PAGE);
  const paginatedRequests = requests.slice(
    (currentPage - 1) * REQUESTS_PER_PAGE,
    currentPage * REQUESTS_PER_PAGE
  );

  return (
    <AdminDashboardLayout>
      <div className="all-withdrawals-table-container">
        <h3>💸 All Withdrawal Requests</h3>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Currency</th>
                    <th>Amount</th>
                    <th>Wallet</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRequests.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        style={{ textAlign: "center", padding: "1rem" }}
                      >
                        No withdrawal requests found
                      </td>
                    </tr>
                  ) : (
                    paginatedRequests.map((req) => (
                      <tr key={req.id}>
                        <td>{req.user_id}</td>
                        <td>{req.currency}</td>
                        <td>{req.amount}</td>
                        <td>{req.wallet}</td>
                        <td>{req.status}</td>
                        <td>
                          {req.status === "pending" && (
                            <div className="btn-cont">
                              <button
                              className="action-btn"
                                onClick={() => handleAction(req.id, "approve")}
                              >
                                Approve
                              </button>
                              <button
                              className="action-btn"
                                onClick={() => handleAction(req.id, "reject")}
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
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
          </>
        )}

        <ToastContainer position="top-right" autoClose={4000} />
      </div>
    </AdminDashboardLayout>
  )
}
