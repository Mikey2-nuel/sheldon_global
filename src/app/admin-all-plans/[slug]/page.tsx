"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminDashboardLayout from "@/app/admin-dashboard-layout/layout";
import "../../styles/account.css";

type Plan = {
  packageName: string;
  idealFor: string;
  percentageProfit: string;
  duration: string;
  minPrice: string;
  maxPrice: string;
};

export default function UpdatePlanPackage() {
  const { slug } = useParams();
  const router = useRouter();

  const [plan, setPlan] = useState<Plan | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/admin/investment/plans/${slug}`);
        if (!res.ok) throw new Error("Plan not found");
        const data = await res.json();
        setPlan({
          packageName: data.type,
          idealFor: data.ideal_for,
          percentageProfit: data.percentage_profit,
          duration: data.duration,
          minPrice: data.min_deposit,
          maxPrice: data.max_deposit,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load plan.");
      }
    };

    if (slug) fetchPlan();
  }, [slug]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (plan) {
      setPlan({ ...plan, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plan) return;

    const payload = {
      type: plan.packageName,
      ideal_for: plan.idealFor,
      percentage_profit: plan.percentageProfit,
      duration: plan.duration,
      min_deposit: plan.minPrice,
      max_deposit: plan.maxPrice,
    };

    try {
      const res = await fetch(`http://localhost:8000/api/admin/investment/plans/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");
      setStatus("✅ Plan updated successfully.");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to update plan.");
    }
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/admin/investment/plans/${slug}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");
      alert("Plan deleted successfully.");
      router.push("/admin-all-plans");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to delete plan.");
    }
  };

  return (
    <AdminDashboardLayout>
      <div className="account-settings-container">
        <div className="account-setting">
          <h2 className="section-header">✏️ Update Investment Plan</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          {plan ? (
            <form onSubmit={handleSubmit} className="form-section">
              <div className="details-form">
                <label>
                  Package Name:
                  <input
                    type="text"
                    name="packageName"
                    value={plan.packageName}
                    onChange={handleChange}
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
                    required
                  />
                </label>
                <label>
                  Package Duration:
                  <input
                    type="text"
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
                    required
                  />
                </label>
              </div>

              <div className="button-group">
                <button type="submit">Update Plan</button>
                <button type="button" onClick={handleDelete} style={{ backgroundColor: "red" }}>
                  Delete Plan
                </button>
              </div>

              {status && <p style={{ marginTop: "10px", color: "blue" }}>{status}</p>}
            </form>
          ) : (
            <p style={{ padding: "1rem", color: "red" }}>
              ⚠️ No plan found for slug: <strong>{slug}</strong>
            </p>
          )}
        </div>
      </div>
    </AdminDashboardLayout>
  );
}
