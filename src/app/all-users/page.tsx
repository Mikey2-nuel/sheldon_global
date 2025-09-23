"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import toast from "react-hot-toast";
import "../styles/all-users-table.css";

type Balance = {
  currency: string;
  amount: number;
};

type UserRecord = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  balances: Balance[];
};

type Currency = {
  symbol: string;
  wallet_address: string;
};

const USERS_PER_PAGE = 10;

export default function AllUsersTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [allActiveUsers, setAllActiveUsers] = useState<UserRecord[]>([]);
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Edit modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<UserRecord | null>(null);
  const [formData, setFormData] = useState<Partial<UserRecord>>({});

  // Credit modal states
  const [isCreditModalOpen, setIsCreditModalOpen] = useState(false);
  const [creditUserId, setCreditUserId] = useState<number | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string>("BTC");
  const [creditAmount, setCreditAmount] = useState<string>("");
  const [creditLoading, setCreditLoading] = useState(false);

  const totalPages = Math.ceil(allActiveUsers.length / USERS_PER_PAGE);
  const paginatedUsers = allActiveUsers.slice(
    (currentPage - 1) * USERS_PER_PAGE,
    currentPage * USERS_PER_PAGE
  );

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [userRes, currencyRes] = await Promise.all([
        fetch("http://localhost:8000/api/user/users"),
        fetch("http://localhost:8000/api/user/currencies"),
      ]);

      const users = await userRes.json();
      const currencySymbols: Currency[] = await currencyRes.json();
      console.log("currencies:", currencySymbols);

      setCurrencies(currencySymbols);

      const enrichedUsers = await Promise.all(
        users.map(async (user: any) => {
          try {
            const balanceRes = await fetch(
              `http://localhost:8000/api/user/${user.id}/balances`
            );
            const balances = await balanceRes.json();

            const normalizedBalances = currencySymbols.map((c) => {
              const match = balances.find(
                (b: Balance) => b.currency === c.symbol
              );
              return {
                currency: c.symbol,
                amount: match ? match.amount : 0,
              };
            });

            return { ...user, balances: normalizedBalances };
          } catch (err) {
            console.error(`Failed to fetch balances for user ${user.id}`, err);
            return {
              ...user,
              balances: currencySymbols.map((symbol) => ({
                currency: symbol,
                amount: 0,
              })),
            };
          }
        })
      );

      setAllActiveUsers(enrichedUsers);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (user: UserRecord) => {
    setEditUser(user);
    setFormData({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    });
    setIsModalOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!editUser) return;
    try {
      const res = await fetch(`http://localhost:8000/api/user/${editUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const updatedUser = await res.json();
        setAllActiveUsers((prev) =>
          prev.map((user) =>
            user.id === updatedUser.id ? { ...user, ...updatedUser } : user
          )
        );
        setIsModalOpen(false);
        setEditUser(null);
        toast.success("User updated successfully!");
        await fetchData();
      } else {
        console.error("Failed to update user");
        toast.error("Failed to update user");
      }
    } catch (err) {
      console.error("Error updating user:", err);
      toast.error("Something went wrong");
    }
  };

  const handleDeleteUser = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/user/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setAllActiveUsers((prev) => prev.filter((u) => u.id !== id));
        setConfirmDeleteId(null);
        toast.success("User deleted successfully!");
        await fetchData();
      } else {
        console.error("Failed to delete user");
        toast.error("Failed to delete user");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error("Something went wrong");
    }
  };

  const handleCreditUser = async () => {
    if (!creditUserId || !selectedCurrency || !creditAmount) return;

    setCreditLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/admin/credit-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: creditUserId,
          currency_symbol: selectedCurrency,
          amount: parseFloat(creditAmount),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to credit user");

      toast.success("User credited successfully!");
      setIsCreditModalOpen(false);
      setCreditUserId(null);
      setCreditAmount("");
      setSelectedCurrency("BTC");

      await fetchData();
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setCreditLoading(false);
    }
  };

  const creditUser = allActiveUsers.find((u) => u.id === creditUserId);

  return (
    <AdminDashboardLayout>
      <div className="all-users-table-container">
        <h3>👥 All Users</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                {currencies.map((currency) => (
                  <th key={currency.symbol}>{currency.symbol.toUpperCase()}</th>
                ))}
                <th>Edit</th>
                <th>Credit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={20}
                    style={{ textAlign: "center", padding: "1rem" }}
                  >
                    Loading users...
                  </td>
                </tr>
              ) : paginatedUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={20}
                    style={{ textAlign: "center", padding: "1rem" }}
                  >
                    No data available
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.first_name}</td>
                    <td>{user.last_name}</td>
                    <td>{user.email}</td>
                    {user.balances.map((bal) => (
                      <td key={bal.currency}>
                        {Number(bal.amount).toFixed(4)}
                      </td>
                    ))}
                    <td>
                      <button onClick={() => handleEditClick(user)}>
                        Edit
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => {
                          setCreditUserId(user.id);
                          setIsCreditModalOpen(true);
                        }}
                      >
                        Credit
                      </button>
                    </td>
                    <td>
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded"
                        onClick={() => setConfirmDeleteId(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={currentPage === i + 1 ? "active" : ""}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Edit User</h3>
            <label>
              First Name:
              <input
                type="text"
                name="first_name"
                value={formData.first_name || ""}
                onChange={handleChange}
                placeholder="First Name"
              />
            </label>
            <label>
              Last Name:
              <input
                type="text"
                name="last_name"
                value={formData.last_name || ""}
                onChange={handleChange}
                placeholder="Last Name"
              />
            </label>
            <label>
              Email:
              <input
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                placeholder="Email"
              />
            </label>

            <div className="modal-actions">
              <button onClick={handleSave} className="btn-save">
                Save
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="btn-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId !== null && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Confirm Deletion</h2>
            <p>
              Are you sure you want to delete this user? This action cannot be
              undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={() => setConfirmDeleteId(null)}
              >
                Cancel
              </button>
              <button
                className="btn-delete"
                onClick={() => handleDeleteUser(confirmDeleteId)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Credit Modal */}
      {isCreditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>
              Credit {creditUser?.first_name} {creditUser?.last_name}
            </h3>
            <label>
              Currency:
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
              >
                {currencies.map((currency) => (
                  <th key={currency.symbol}>{currency.symbol.toUpperCase()}</th>
                ))}
              </select>
            </label>

            <label>
              Amount:
              <input
                type="number"
                value={creditAmount}
                onChange={(e) => setCreditAmount(e.target.value)}
                placeholder="Enter amount"
              />
            </label>

            <div className="modal-actions">
              <button onClick={handleCreditUser} disabled={creditLoading}>
                {creditLoading ? "Crediting..." : "Credit"}
              </button>
              <button
                onClick={() => {
                  setIsCreditModalOpen(false);
                  setCreditUserId(null);
                  setCreditAmount("");
                  setSelectedCurrency("BTC");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminDashboardLayout>
  );
}
