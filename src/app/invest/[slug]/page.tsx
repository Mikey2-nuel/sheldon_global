"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import UserDashboardLayout from "@/app/pages/user-dashboard-layout/page";
import "../../styles/invest-slug.css";

type Plan = {
  type: string;
  slug: string;
  ideal_for: string;
  min_deposit: string;
  max_deposit: string;
  percentage_profit: string;
  duration: string;
};

type Currency = {
  symbol: string;
  wallet_address: string;
};

function formatSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function InvestmentPlanDetail() {
  const { slug } = useParams();
  const formattedPlan = formatSlug(slug as string);

  const [plan, setPlan] = useState<Plan | null>(null);
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");
  const [durationDays, setDurationDays] = useState<number | null>(null);
  const [percentageProfit, setPercentageProfit] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [availableCurrencies, setAvailableCurrencies] = useState<Currency[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedId = localStorage.getItem("userId");
      setUserId(storedId);
    }

    const fetchCurrencies = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/user/currencies");
        const data = await res.json();
        console.log(data);
        
        setAvailableCurrencies(data);
      } catch (err) {
        console.error("Failed to fetch currencies:", err);
      }
    };

const fetchPlan = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/admin/investment/plans/${slug}`);
        if (!res.ok) throw new Error("Plan not found");
        const data = await res.json();
        setPlan({
          type: data.type,
          slug: data.slug,
          ideal_for: data.ideal_for,
          min_deposit: data.min_deposit,
          max_deposit: data.max_deposit,
          percentage_profit: data.percentage_profit,
          duration: data.duration,
        });
      } catch (err) {
        console.error("Failed to fetch plan:", err);
        setError("Invalid plan selected.");
      }
    };

    if (slug) {
      fetchCurrencies();
      fetchPlan();
    }
  }, [slug]);

  const selectedCurrency = availableCurrencies.find(
  (c) => c.symbol === currency
);
const wallet = selectedCurrency?.wallet_address || "Not available";

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!plan) {
      setError("Invalid plan selected.");
      return;
    }

    if (!userId) {
      setError("User not authenticated.");
      return;
    }

    const min = parseFloat(plan.min_deposit.replace(/[^0-9.]/g, ""));
    const max =
      plan.max_deposit.toLowerCase() === "unlimited"
        ? Infinity
        : parseFloat(plan.max_deposit.replace(/[^0-9.]/g, ""));
    const deposit = parseFloat(amount);

    if (!currency) {
      setError("Select a valid currency.");
      return;
    }

    if (isNaN(deposit) || deposit < min || deposit > max) {
      setError(`Amount must be between ${plan.min_deposit} and ${plan.max_deposit}`);
      return;
    }

    setError("");
    setLoading(true);
    setStatus("Preparing transaction...");

    const parsedDuration = parseInt(plan.duration.replace(/[^0-9]/g, ""), 10);
    const parsedPercentageProfit = parseFloat(plan.percentage_profit.replace(/[^0-9.]/g, ""));

    try {
      const requestBody = {
        userId,
        planSlug: slug,
        planType: plan.type,
        amount: deposit,
        currency,
        orderId: `${userId}-${slug}`,
        durationDays: parsedDuration,
        percentageProfit: parsedPercentageProfit,
      };

      setDurationDays(parsedDuration);
      setPercentageProfit(parsedPercentageProfit);

      await fetch("http://localhost:8000/api/investment/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      setShowModal(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  const handleCopy = () => {
    const wallet = selectedCurrency?.wallet_address || "Not available";
    navigator.clipboard.writeText(wallet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Hide after 2 seconds
  };

  return (
    <UserDashboardLayout>
      <h2 className="slug-header">{formattedPlan}</h2>
      <main className="invest-pay-detail">
        {plan ? (
          <>
            <p>
              Ideal For: <strong>{plan.ideal_for}</strong>
            </p>
            <p>
              Deposit Range: <strong>{plan.min_deposit} – {plan.max_deposit}</strong>
            </p>
            <p>
              Profit: <strong>{plan.percentage_profit}</strong> | Duration:{" "}
              <strong>{plan.duration}</strong>
            </p>

            <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
              <label>
                Select Currency:
                <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  <option value="">-- Select a currency --</option>
                  {availableCurrencies.map(({ symbol }) => (
                    <option key={symbol} value={symbol}>
                      {symbol}
                    </option>
                  ))}
                </select>
              </label>

              <br />

              <label>
                Enter Amount (USD):
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={`Min: ${plan.min_deposit}, Max: ${plan.max_deposit}`}
                />
              </label>

              {error && <p style={{ color: "red" }}>{error}</p>}
              {status && <p style={{ color: "blue" }}>{status}</p>}

              <button type="submit" style={{ marginTop: "10px" }} disabled={loading}>
                {loading ? "Processing..." : "Proceed"}
              </button>
            </form>

            {showModal && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <h3>Confirm Your Investment</h3>
                  <p>
                    <strong>Plan:</strong> {plan.type}
                  </p>
                  <p>
                    <strong>Amount:</strong> ${amount}
                  </p>
                  <p>
                    <strong>Currency:</strong> {currency}
                  </p>
                  <p>
                    <strong>Duration:</strong>{" "}
                    {plan.duration.includes("hour")
                      ? plan.duration
                      : `${durationDays} days`}
                  </p>
                  <p>
                    <strong>Profit:</strong> {percentageProfit}%
                  </p>
                  <p>
                    <strong>Wallet Address:</strong>
                  </p>
                  <div className="wallet-box">
                    <code>{wallet}</code>
                    <button onClick={handleCopy}>Copy</button>
                  </div>
                  {copied && (
                    <p style={{ color: "green", fontSize: "14px" }}>
                      Wallet address copied!
                    </p>
                  )}
                  <div className="modal-actions">
                    <button onClick={() => setShowModal(false)}>Cancel</button>
                    <button onClick={() => setShowConfirmationModal(true)}>
                      I've made the transfer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showConfirmationModal && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <h3>Transfer Submitted</h3>
                  <p>Thank you! Your payment has been submitted.</p>
                  <p>
                    Please wait while our admin confirms your transfer and
                    activates your investment.
                  </p>
                  <p>
                    Status: <strong>Pending</strong>
                  </p>
                  <div className="modal-actions">
                    <button
                      onClick={() => {
                        setShowConfirmationModal(false);
                        setShowModal(false);
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <p style={{ color: "red" }}>Plan not found.</p>
        )}
      </main>
    </UserDashboardLayout>
  );
}
