"use client";
import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import "../styles/view-currencies.css";

type Coin = {
  symbol: string;
  value: string;
  wallet: string;
  isEditing: boolean;
  tempWallet: string;
};

const CryptoWalletTable: React.FC = () => {
  const [coins, setCoins] = useState<Coin[]>([]);

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/user/currencies");
        const data: { symbol: string; name: string; wallet_address: string }[] = await res.json();

        const hydratedCoins: Coin[] = data.map((currency) => ({
          symbol: currency.symbol,
          value: currency.symbol,
          wallet: currency.wallet_address || "",
          isEditing: false,
          tempWallet: "",
        }));

        setCoins(hydratedCoins);
      } catch (err) {
        console.error("Failed to fetch currencies:", err);
      }
    };

    fetchCurrencies();
  }, []);

const handleEditClick = (index: number): void => {
    const updatedCoins = [...coins];
    updatedCoins[index].isEditing = true;
    updatedCoins[index].tempWallet = updatedCoins[index].wallet;
    setCoins(updatedCoins);
  };

  const handleSaveClick = async (index: number): Promise<void> => {
    const updatedCoins = [...coins];
    const coin = updatedCoins[index];

    try {
      const res = await fetch(`http://localhost:8000/api/user/currencies/${coin.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet_address: coin.tempWallet }),
      });

      if (!res.ok) {
        throw new Error("Failed to update wallet address");
      }

      coin.wallet = coin.tempWallet;
      coin.isEditing = false;
      setCoins(updatedCoins);
    } catch (err) {
      console.error("Update error:", err);
      // Optionally show error feedback to user
    }
  };

  const handleChange = (index: number, value: string): void => {
    const updatedCoins = [...coins];
    updatedCoins[index].tempWallet = value;
    setCoins(updatedCoins);
  };

  return (
    <AdminDashboardLayout>
      <div className="all-currencies-table">
        <h3>All Currencies</h3>
        <div className="table-wrapper">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Coin Name</th>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Wallet Address</th>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin, index) => (
                <tr key={coin.value}>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{coin.symbol}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {coin.isEditing ? (
                      <input
                        type="text"
                        value={coin.tempWallet}
                        onChange={(e) => handleChange(index, e.target.value)}
                        style={{ width: "100%" }}
                      />
                    ) : (
                      coin.wallet || "No address yet"
                    )}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {coin.isEditing ? (
                      <button onClick={() => handleSaveClick(index)}>Save</button>
                    ) : (
                      <button onClick={() => handleEditClick(index)}>Edit address</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminDashboardLayout>
  );
};

export default CryptoWalletTable;
