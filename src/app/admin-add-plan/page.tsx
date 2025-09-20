"use client";

import React, { useState } from "react";
import AdminDashboardLayout from "@/app/admin-dashboard-layout/page";
import "../styles/account.css";

type Plan = {
  packageName: string;
  idealFor: string;
  percentageProfit: string;
  duration: string;
  minPrice: string;
  maxPrice: string;
};

export default function AddPlanForm() {
  const [plan, setPlan] = useState<Plan>({
    packageName: "",
    idealFor: "",
    percentageProfit: "",
    duration: "",
    minPrice: "",
    maxPrice: "",
  });

  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPlan((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");

    const payload = {
      type: plan.packageName,
      ideal_for: plan.idealFor,
      percentage_profit: plan.percentageProfit,
      duration: `${plan.duration} days`,
      min_deposit: plan.minPrice,
      max_deposit: plan.maxPrice,
    };

    try {
      const res = await fetch("http://localhost:8000/api/admin/investment/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to add plan");
      }

      setStatus("✅ New plan added successfully!");
      setPlan({
        packageName: "",
        idealFor: "",
        percentageProfit: "",
        duration: "",
        minPrice: "",
        maxPrice: "",
      });
    } catch (err) {
      console.error("Add plan error:", err);
      setStatus("❌ Failed to add plan. Please try again.");
    }
  };

  const handleCancel = () => {
    setPlan({
      packageName: "",
      idealFor: "",
      percentageProfit: "",
      duration: "",
      minPrice: "",
      maxPrice: "",
    });
    setStatus(null);
  };

  return (
    <AdminDashboardLayout>
      <div className="account-settings-container">
        <div className="account-setting">
          <h2 className="section-header">➕ Add New Investment Plan</h2>
          <form onSubmit={handleSubmit} className="form-section">
            <div className="details-form">
              <label>
                Package Name:
                <input
                  type="text"
                  name="packageName"
                  value={plan.packageName}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </label>

              <label>
                Ideal For:
                <input
                  type="text"
                  name="idealFor"
                  value={plan.idealFor}
                  onChange={handleChange}
                  placeholder="e.g. New investors exploring crypto"
                  required
                />
              </label>

              <label>
                Daily Percentage Increase:
                <input
                  type="text"
                  name="percentageProfit"
                  value={plan.percentageProfit}
                  onChange={handleChange}
                  placeholder="e.g. 1.2%"
                  required
                />
              </label>

              <label>
                Package Duration (Days):
                <input
                  type="number"
                  name="duration"
                  value={plan.duration}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Minimum Deposit:
                <input
                  type="text"
                  name="minPrice"
                  value={plan.minPrice}
                  onChange={handleChange}
                  placeholder="e.g. $100"
                  required
                />
              </label>

              <label>
                Maximum Deposit:
                <input
                  type="text"
                  name="maxPrice"
                  value={plan.maxPrice}
                  onChange={handleChange}
                  placeholder="e.g. $1,500"
                  required
                />
              </label>
            </div>

            <div className="button-group">
              <button type="submit">Add Plan</button>
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </div>

            {status && <p style={{ marginTop: "10px", color: "blue" }}>{status}</p>}
          </form>
        </div>
      </div>
    </AdminDashboardLayout>
  );
}
