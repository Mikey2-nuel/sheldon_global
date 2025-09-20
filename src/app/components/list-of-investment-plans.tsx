"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import "../styles/loans.css";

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

export default function ListOfInvestmentPlans() {
  const [plans, setPlans] = useState<Plan[]>([]);

  const fetchPlans = async () => {
    try {
      const res = await fetch(
        "http://localhost:8000/api/admin/investment/plans"
      );
      const data = await res.json();
      console.log("fetched plans:", data);

      setPlans(data);
    } catch (err) {
      console.error("Failed to fetch plans:", err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <section id="loans" className="loans-container">
      <h3 className="text-2xl font-bold mb-6">
        Choose Your Path to Crypto Wealth
      </h3>
      <p>
        At Sheldon Global Crypto Investment, we understand that every investor
        has a unique journey. That’s why we offer tailored investment packages
        designed to match your goals, risk appetite, and experience level.
        Whether you're just starting out or scaling your portfolio, our plans
        combine expert insights, secure asset management, and real-time market
        tracking, all backed by blockchain transparency. Your future deserves a
        strategy. Let’s build it together.
      </p>
      <h5> Investment Packages </h5>
      <div className="loans-list">
        {plans.map((plan, index) => (
          <a href="/pages/signin" key={index}>
            <div key={index} className="plan-card">
              <Image
                src="/freepik__the-style-is-candid-image-photography-with-natural__56554.jpeg"
                alt={plan.type}
                className="plan-image"
                width={240}
                height={330}
              />
              <div className="overrlay"></div>
              <div className="plan-texts">
                <h2 className="plan-text-head">{plan.type}</h2>
                <p className="ideal">
                  Ideal For: <strong>{plan.ideal_for}</strong>
                </p>
                <p>
                  Min Deposit: <strong>${plan.min_deposit}</strong>
                </p>
                <p>
                  Max Deposit: <strong>${plan.max_deposit}</strong>
                </p>
                <p>
                  Daily Profit: <strong>{plan.percentage_profit}</strong>
                </p>
                <p>
                  Duration: <strong>{plan.duration}</strong>
                </p>
                <button className="plan-button">join now</button>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
