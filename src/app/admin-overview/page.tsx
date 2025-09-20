'use client';
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import AdminDashboardLayout from "../admin-dashboard-layout/page";
import "../styles/admin-overview.css";

export default function AdminOverallOverview() {
  const [totalInvestors, setTotalInvestors] = useState(0);
const [totalInvested, setTotalInvested] = useState(3);
const [requestedWithdrawal, setRequestedWithdrawal] = useState(1);
const [totalAmountWithdrawn, setTotalAmountWithdrawn] = useState(30000);
const [totalAmountDeposited, setTotalAmountDeposited] = useState(50000);
  //   const router = useRouter();

  useEffect(() => {
  async function fetchDashboardMetrics() {
    try {
      // Fetch users
      const userRes = await fetch("http://localhost:8000/api/user/users");
      const users = await userRes.json();
      if (userRes.ok && Array.isArray(users)) {
        setTotalInvestors(users.filter(user => user.role === "user").length);
      }

      // Fetch investments
      const investmentRes = await fetch("http://localhost:8000/api/investment/admin/all-investments");
      const investments = await investmentRes.json();

      if (investmentRes.ok && Array.isArray(investments)) {
        // Total Invested: status !== "pending" && !== "failed"
        const validInvestments = investments.filter(
          inv => inv.status !== "pending" && inv.status !== "failed"
        );
        const totalInvestedAmount = validInvestments.reduce(
          (sum, inv) => sum + Number(inv.amount),
          0
        );
        setTotalInvested(totalInvestedAmount);

        // Total Deposited: status === "confirmed" || "completed"
        const depositedInvestments = investments.filter(
          inv => inv.status === "confirmed" || inv.status === "completed"
        );
        const totalDepositedAmount = depositedInvestments.reduce(
          (sum, inv) => sum + Number(inv.amount),
          0
        );
        setTotalAmountDeposited(totalDepositedAmount);
      }

      // Fetch withdrawals
      const withdrawalRes = await fetch("http://localhost:8000/api/withdrawals");
      const withdrawals = await withdrawalRes.json();

      if (withdrawalRes.ok && Array.isArray(withdrawals)) {
        // Total withdrawal requests
        setRequestedWithdrawal(withdrawals.length);

        // Total amount withdrawn: status === "confirmed"
        const confirmedWithdrawals = withdrawals.filter(w => w.status === "confirmed");
        const totalWithdrawnAmount = confirmedWithdrawals.reduce(
          (sum, w) => sum + Number(w.amount),
          0
        );
        setTotalAmountWithdrawn(totalWithdrawnAmount);
      }
    } catch (err) {
      console.error("Error fetching dashboard metrics:", err);
    }
  }

  fetchDashboardMetrics();
}, []);


  return (
    <AdminDashboardLayout>
      <main className="admin-overview-dashboard">
        <h2>dashboard overview</h2>
        <div className="admin-overview-dashboard-container">
            <div
              className="admin-overview-card"
              //   onClick={() => handleCardClick(coin.symbol)}
            >
              <div className="card-header">
                <div className="coin-info">
                  <span className="coin-name">Total Investors</span>
                </div>
                <span className="coin-balance">
                  {totalInvestors.toLocaleString()}
                </span>
              </div>

                <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>

            <div
              className="admin-overview-card"
              //   onClick={() => handleCardClick(coin.symbol)}
            >
              <div className="card-header">
                <div className="coin-info">
                  <span className="coin-name">Total Invested</span>
                </div>
                <span className="coin-balance">
                  {totalInvested.toLocaleString()}
                </span>
              </div>

                <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>
            
            <div
              className="admin-overview-card"
              //   onClick={() => handleCardClick(coin.symbol)}
            >
              <div className="card-header">
                <div className="coin-info">
                  <span className="coin-name">Requested Withdrawal</span>
                </div>
                <span className="coin-balance">
                  {requestedWithdrawal.toLocaleString()}
                </span>
              </div>

                <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>

            <div
              className="admin-overview-card"
              //   onClick={() => handleCardClick(coin.symbol)}
            >
              <div className="card-header">
                <div className="coin-info">
                  <span className="coin-name">Total Amount Withdrawn</span>
                </div>
                <span className="coin-balance">
                  ${totalAmountWithdrawn.toLocaleString()}
                </span>
              </div>

                <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>

            <div
              className="admin-overview-card"
              //   onClick={() => handleCardClick(coin.symbol)}
            >
              <div className="card-header">
                <div className="coin-info">
                  <span className="coin-name">Total Amount Deposited</span>
                </div>
                <span className="coin-balance">
                  ${totalAmountDeposited.toLocaleString()}
                </span>
              </div>

                <Image src="/dashboard.png" alt="" width={18} height={18} />
            </div>
            
            </div>
      </main>
    </AdminDashboardLayout>
  );
}
