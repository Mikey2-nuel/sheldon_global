"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "@/app/admin-dashboard-layout/page";
import "../styles/account.css";

export default function WebsiteSettings() {
  const [link, setLink] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [commission, setCommission] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8000/api/admin/website-settings")
      .then((res) => res.json())
      .then((data) => {
        setLink(data.website_link);
        setName(data.name);
        setEmail(data.email);
        setTitle(data.title);
        setYear(data.year);
        setCommission(data.referral_commission);
      })
      .catch((err) => console.error("Failed to fetch settings:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      website_link: link,
      name,
      email,
      title,
      year,
      referral_commission: commission,
    };

    try {
      const res = await fetch(
        "http://localhost:8000/api/admin/website-settings",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (res.ok) {
        setShowModal(true);
      } else {
        alert("Failed to update settings.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("An error occurred while updating settings.");
    }
  };

  return (
    <AdminDashboardLayout>
      <div className="account-settings-container">
        <div className="account-setting">
          <h2 className="section-header">⚙️ Website Settings</h2>
          <form onSubmit={handleSubmit} className="form-section">
            <div className="details-form2">
              <label>
                Website Link:
                <input
                  type="url"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  required
                />
              </label>

              <label>
                Website Name:
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label>
                Website Email:
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              <label>
                Website Title:
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </label>

              <label>
                Website Year:
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                />
              </label>

              <label>
                Referral Commission (%):
                <input
                  type="number"
                  value={commission}
                  onChange={(e) => setCommission(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="button-group">
              <button type="submit">Update Settings</button>
            </div>
          </form>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>✅ Success</h3>
            <p>Website settings updated successfully!</p>
            <div className="modal-actions">
              <button onClick={() => setShowModal(false)} className="btn-close">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminDashboardLayout>
  );
}
