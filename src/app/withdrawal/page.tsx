"use client";

import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jwtDecode } from "jwt-decode";
import UserDashboardLayout from "@/app/user-dashboard-layout/layout";
import "../styles/withdrawal.css";

type Investment = {
  currency: string;
  amount: number;
  status: string;
};

type Balance = {
  currency: string;
  amount: number;
};

type Currency = {
  symbol: string;
  wallet_address: string;
};

type DecodedToken = {
  userId?: number;
  id?: number;
  exp: number;
};

export default function Withdrawal() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [currency, setCurrency] = useState<string>("");
  const [amount, setAmount] = useState("");
  const [wallet, setWallet] = useState("");
  const [loading, setLoading] = useState(false);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [availableBalance, setAvailableBalance] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    let decoded: DecodedToken;
    try {
      decoded = jwtDecode(token);
    } catch (err) {
      console.error("Token decode error:", err);
      return;
    }

    const isExpired = decoded.exp * 1000 < Date.now();
    if (isExpired) {
      toast.error("Session expired. Please log in again.");
      return;
    }

    const userId = decoded.userId ?? decoded.id;
    if (!userId || isNaN(userId)) {
      toast.error("Invalid user ID.");
      return;
    }

    fetchBalances(userId, token);
  }, []);

  const fetchBalances = async (userId: number, token: string) => {
    try {
      const [currencyRes, investmentRes] = await Promise.all([
        fetch("http://localhost:8000/api/user/currencies"),
        fetch(
          `http://localhost:8000/api/investment/user/${userId}/investments`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        ),
      ]);

      const supportedCurrencies: Currency[] = await currencyRes.json();
      const investments: Investment[] = await investmentRes.json();

      const confirmed = investments.filter((inv) => inv.status === "confirmed");

      const grouped: Record<string, number> = {};
      supportedCurrencies.forEach((c) => {
        grouped[c.symbol] = 0;
      });

      confirmed.forEach((inv) => {
        grouped[inv.currency] += Number(inv.amount);
      });

      const balancesArray: Balance[] = supportedCurrencies.map((c) => ({
        currency: c.symbol,
        amount: grouped[c.symbol] || 0,
      }));

      setBalances(balancesArray);
    } catch (err) {
      console.error("Unable to load balances:", err);
      toast.error("Unable to load balances.");
    }
  };

  useEffect(() => {
    const selected = balances.find((b) => b.currency === currency);
    setAvailableBalance(selected ? selected.amount : null);
  }, [currency, balances]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedAmount = parseFloat(amount);
    const token = localStorage.getItem("token");

    if (!currency) return toast.error("Select a valid currency.");
    if (!amount || parsedAmount <= 0)
      return toast.error("Enter a valid amount.");
    if (availableBalance !== null && parsedAmount > availableBalance)
      return toast.error("Amount exceeds available balance.");
    if (!wallet || wallet.length < 10)
      return toast.error("Enter a valid wallet address.");
    if (!token) return toast.error("Authentication token missing.");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/withdrawals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currency,
          amount: parsedAmount,
          wallet,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Something went wrong.");
      } else {
        toast.success("Withdrawal request submitted successfully.");
        setCurrency("");
        setAmount("");
        setWallet("");
        setAvailableBalance(null);
      }
    } catch (err) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserDashboardLayout>
      <h2 className="withdrawal-header">Withdrawal</h2>
      <main className="withdrawal-container">
        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <label>
            Select Currency:
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="">-- Select a currency --</option>
              {currencies.map((c) => (
                <option key={c.symbol} value={c.symbol}>
                  {c.symbol}
                </option>
              ))}
            </select>
          </label>

          {availableBalance !== null && (
            <p style={{ marginTop: "5px", fontSize: "0.9rem", color: "#555" }}>
              Available Balance: {Number(availableBalance).toFixed(4)}
            </p>
          )}

          <br />

          <label>
            Enter Amount:
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              min="0"
              step="0.01"
            />
          </label>

          <br />

          <label>
            Wallet Address:
            <input
              type="text"
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              placeholder="Enter wallet address"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{ marginTop: "10px" }}
          >
            {loading ? "Submitting..." : "Proceed"}
          </button>
        </form>
        <ToastContainer position="top-right" autoClose={4000} />
      </main>
    </UserDashboardLayout>
  );
}
