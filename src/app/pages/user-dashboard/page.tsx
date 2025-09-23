"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UserDashboardLayout from "../../user-dashboard-layout/layout";
import "../../styles/list-of-available-crypto.css";
import { jwtDecode } from "jwt-decode";

type User = {
  id: number;
  first_name: string;
  last_name: string;
};

type DecodedToken = {
  userId?: number;
  id?: number;
  exp: number;
};

type Currency = {
  symbol: string;
  wallet_address: string;
};

type Investment = {
  currency: string;
  amount: number;
  status: string;
};

type CoinDisplay = {
  symbol: string;
  name: string;
  logo: string;
  balance: number;
  dollarValue: number;
  walletAddress: string;
};

export default function CryptoDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [coins, setCoins] = useState<CoinDisplay[]>([]);
  const [loading, setLoading] = useState(true);

  const coinGeckoMap: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  "USDT-ERC20": "tether",
  "USDT-TRC20": "tether",
};

  const logoMap: Record<string, string> = {
    BTC: "/bitcoin-btc-logo.png",
    ETH: "/ethereum-eth-logo.png",
    "USDT-ERC20": "/tether-usdt-logo.png",
    "USDT-TRC20": "/tether-usdt-logo.png",
  };

    // ✅ Fetch user on mount
    useEffect(() => {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
  
      if (!token || !userId) return;
  
      const fetchUser = async () => {
        try {
          const res = await fetch("http://localhost:8000/api/user/users", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
  
          if (!res.ok) throw new Error("Failed to fetch user");
  
          const users: User[] = await res.json();
          const currentUser = users.find((u) => u.id === Number(userId));
          if (currentUser) setUser(currentUser);
        } catch (err) {
          console.error("User fetch error:", err);
        }
      };
  
      fetchUser();
    }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/pages/signin");
      return;
    }

    let decoded: DecodedToken;
    try {
      decoded = jwtDecode(token);
    } catch (err) {
      console.error("Token decode error:", err);
      localStorage.removeItem("token");
      router.replace("/pages/signin");
      return;
    }

    const isExpired = decoded.exp * 1000 < Date.now();
    if (isExpired) {
      localStorage.removeItem("token");
      router.replace("/pages/signin");
      return;
    }

    const userId = decoded.userId ?? decoded.id;
    if (!userId || isNaN(userId)) {
      console.error("Invalid user ID in token");
      localStorage.removeItem("token");
      router.replace("/pages/signin");
      return;
    }

    fetchDashboardData(userId, token);
  }, []);

const fetchDashboardData = async (userId: number, token: string) => {
  try {
    const [currencyRes, investmentRes] = await Promise.all([
      fetch("http://localhost:8000/api/user/currencies"),
      fetch(`http://localhost:8000/api/investment/user/${userId}/investments`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    ]);

    const supportedCurrencies: Currency[] = await currencyRes.json();
    const investments: Investment[] = await investmentRes.json();

    // Extract CoinGecko IDs
    const coinIds = Array.from(
      new Set(
        supportedCurrencies.map((currency) =>
          coinGeckoMap[currency.symbol] || currency.symbol.toLowerCase()
        )
      )
    ).join(",");

    const priceRes = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coinIds}&vs_currencies=usd`
    );
    const prices = await priceRes.json();

    // Group confirmed investments by currency
    const grouped: Record<string, number> = {};
    supportedCurrencies.forEach(({ symbol }) => {
      grouped[symbol] = 0;
    });

    const confirmed = investments.filter((inv) => inv.status === "confirmed");
    confirmed.forEach((inv) => {
      const symbol = inv.currency;
      grouped[symbol] += Number(inv.amount);
    });

    // Merge currency info with pricing and balances
    const merged: CoinDisplay[] = supportedCurrencies.map(({ symbol, wallet_address }) => {
      const name = symbol.includes("USDT") ? "Tether" : symbol;
      const coinId = coinGeckoMap[symbol] || symbol.toLowerCase();
      const usdRate = prices[coinId]?.usd || 0;
      const balance = grouped[symbol] || 0;

      return {
        symbol,
        name: `${name} Balance`,
        logo: logoMap[symbol] || "/logos/default.png",
        balance,
        dollarValue: balance * usdRate,
        walletAddress: wallet_address,
      };
    });

    const sorted = merged.sort((a, b) => a.name.localeCompare(b.name));
    setCoins(sorted);
  } catch (err) {
    console.error("Dashboard error:", err);
  } finally {
    setLoading(false);
  }
};

  return (
    <UserDashboardLayout>
      <main className="crypto-dashboard">
        <div className="header-greeting">
          <h1 className="header-head">Welcome{user ? `, ${user.first_name}!` : "!"}</h1>
          <span>👋</span>
        </div>
        <h2>dashboard</h2>
        <div className="crypto-dashboard-container">
          {loading ? (
            <p>Loading balances...</p>
          ) : (
            coins.map((coin) => (
              <div key={coin.symbol} className="crypto-card">
                <div className="card-header">
                  <div className="coin-info">
                    <img
                      src={coin.logo}
                      alt={coin.name}
                      className="coin-logo"
                    />
                    <span className="coin-name">{coin.name}</span>
                  </div>
                  <span className="coin-balance">
                    {coin.balance.toFixed(4)} {coin.symbol}
                  </span>
                </div>
                <div className="card-body">
                  <p className="dollar-value">
                    $
                    {coin.dollarValue.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}
                  </p>
                  <button className="invest-button">Invest Now</button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </UserDashboardLayout>
  );
}
