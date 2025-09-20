"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import UserDashboardLayout from "../pages/user-dashboard-layout/page";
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/admin/investment/plans");
        const data = await res.json();
        setPlans(data);
      } catch (err) {
        console.error("Failed to fetch investment plans:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  return (
    <UserDashboardLayout>
      <main className="invest-dashboard">
        <h2>Investment Plans</h2>
        {loading ? (
          <p>Loading plans...</p>
        ) : (
          <div className="invest-dashboard-container">
            {plans.map((plan) => (
              <Link href={`/invest/${plan.slug}`} key={plan.id}>
                <div className="plan-card">
                  <div className="plan-texts">
                    <h2 className="plan-text-head">{plan.type}</h2>
                    <p className="ideal">
                      Ideal For: <strong>{plan.ideal_for}</strong>
                    </p>
                    <p>
                      Min Deposit: <strong>{plan.min_deposit}</strong>
                    </p>
                    <p>
                      Max Deposit: <strong>{plan.max_deposit}</strong>
                    </p>
                    <p>
                      Daily Profit: <strong>{plan.percentage_profit}</strong>
                    </p>
                    <p>
                      Duration: <strong>{plan.duration}</strong>
                    </p>
                    <button className="plan-button">Select Plan</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </UserDashboardLayout>
  );
}
