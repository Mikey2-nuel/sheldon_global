"use client";
import React from "react";
import { useState } from "react";
import UserDashboardLayout from "../pages/user-dashboard-layout/page";
import "../styles/referral.css";

export default function ReferralSection() {
  const [copied, setCopied] = useState(false);
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [error, setError] = useState("");
  const referralLink = "https://ownest.io/register?ref=shuja";

  const referrals = [
    { name: "John Doe", joined: "2025-08-20" },
    { name: "Jane Smith", joined: "2025-08-22" },
  ];

  const referralCount = referrals.length;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currency || parseFloat(currency) <= 0) {
      setError("Select a valid currency.");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid withdrawal amount.");
      return;
    }

    if (!walletAddress || walletAddress.length < 10) {
      setError("Please enter a valid wallet address.");
      return;
    }

    setError("");
    alert(`Withdrawal request submitted:
    Currency: ${currency}
    Amount: $${amount}
    Wallet Address: ${walletAddress}`);
    alert(`Proceeding with ${currency} deposit of $${amount}`);

    // You can now send this data to your backend or trigger a confirmation flow
  };

  return (
    <UserDashboardLayout>
      <div className="referral-withdraw-container">
        <div className="referral-section">
          <h2 className="withdrawal-header">Referrals</h2>

          <div className="referral-input">
            <label>Share Your Referral Link</label>
            <input
              type="text"
              value="https://ownest.io/register?ref=shuja"
              readOnly
            />
            <button onClick={handleCopy}>Copy Link</button>

            <div className="referral-counter">
              <p>
                Total Referrals: <strong>{referralCount}</strong>
              </p>
            </div>
          </div>
        </div>

        <main className="withdrawal-container">
          <h2 className="withdrawal-header">Withdrawal Referral Bonus</h2>
          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <label>
              Select Currency:
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="">-- Select a currency --</option>
                <option value="BTC">Bitcoin (BTC)</option>
                <option value="ETH">Ethereum (ETH)</option>
                <option value="TRX">Tron (TRX)</option>
                <option value="DOGE">Dogecoin (DOGE)</option>
                <option value="BCH">Bitcoin Cash (BCH)</option>
                <option value="USDT(TRC20)">Tether TRC20 (USDT)</option>
                <option value="BNB">Binance Coin (BNB)</option>
                <option value="LTC">Litecoin (LTC)</option>
                <option value="USDT(ERC20)">Tether ERC20 (USDT)</option>
                <option value="BUSD">Binance USD (BUSD)</option>
              </select>
            </label>

            <br />

            <label>
              Enter Amount (USD):
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
              />
            </label>

            <br />

            <label>
              Wallet Address:
              <input
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="Enter wallet address"
              />
            </label>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button type="submit" style={{ marginTop: "10px" }}>
              Proceed
            </button>
          </form>
        </main>
      </div>

      <div className="list-of-referrals">
        {referralCount === 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>You do not have any active downlines.</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((referral, index) => (
                <tr key={index}>
                  <td>{referral.name}</td>
                  <td>{referral.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </UserDashboardLayout>
  );
}
