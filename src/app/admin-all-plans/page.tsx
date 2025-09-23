"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import "../styles/invest.css";

type Plan = {
  id: number;
  type: string;
  ideal_for: string;
  min_deposit: string;
  max_deposit: string;
  percentage_profit: string;
  duration: string;
  slug: string;
};

export default function CryptoInvest() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [status, setStatus] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<Plan | null>(null);

  const fetchPlans = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/admin/investment/plans");
      const data = await res.json();
      setPlans(data);
    } catch (err) {
      console.error("Failed to fetch plans:", err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleDelete = async () => {
    if (!planToDelete) return;

    try {
      const res = await fetch(
        `http://localhost:8000/api/admin/investment/plans/${planToDelete.slug}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete plan");
      }

      setStatus(`✅ Plan "${planToDelete.type}" deleted successfully.`);
      setShowDeleteModal(false);
      setPlanToDelete(null);
      await fetchPlans();
    } catch (err) {
      console.error("Delete error:", err);
      setStatus("❌ Failed to delete plan.");
      setShowDeleteModal(false);
    }
  };

  return (
    <AdminDashboardLayout>
      <main className="invest-dashboard">
        <h2>Investment Plans</h2>
        {status && <p style={{ color: "blue", marginBottom: "10px" }}>{status}</p>}
        <div className="invest-dashboard-container">
          {plans.map((plan) => (
            <div className="plan-card" key={plan.id}>
              <div className="plan-texts">
                <h2 className="plan-text-head">{plan.type}</h2>
                <p className="ideal">
                  Ideal For: <strong>{plan.ideal_for}</strong>
                </p>
                <p>Min Deposit: <strong>${plan.min_deposit}</strong></p>
                <p>Max Deposit: <strong>${plan.max_deposit}</strong></p>
                <p>Daily Profit: <strong>{plan.percentage_profit}</strong></p>
                <p>Duration: <strong>{plan.duration}</strong></p>
                <div className="btn-cont">
                  <Link href={`/admin-all-plans/${plan.slug}`}>
                    <button className="plan-button">Update</button>
                  </Link>
                  <button
                    className="plan-button"
                    style={{ backgroundColor: "red" }}
                    onClick={() => {
                      setPlanToDelete(plan);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showDeleteModal && planToDelete && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>Confirm Delete</h3>
              <p>
                Are you sure you want to delete <strong>{planToDelete.type}</strong>?
              </p>
              <div className="modal-actions">
                <button onClick={() => setShowDeleteModal(false)}>Cancel</button>
                <button
                  style={{ backgroundColor: "red" }}
                  onClick={handleDelete}
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </AdminDashboardLayout>
  );
}
