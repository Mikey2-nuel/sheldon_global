"use client";

import React, { useState } from "react";
import AdminDashboardLayout from "@/app/admin-dashboard-layout/page";
import "../styles/account.css";

const SendMailToUsers = () => {
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/mail/all", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ subject, title, message }),
      });

      const result = await res.json();

      if (res.ok) {
        setSubject("");
        setTitle("");
        setMessage("");
        setSuccessMessage(result.message || "Mail sent successfully.");
        setErrorMessage(""); // ✅ Clear any previous error
        setShowModal(true); // ✅ Show success modal
      } else {
        setSuccessMessage("");
        setErrorMessage(result.error || "Failed to send mail.");
        setShowModal(true); // ✅ Show error modal
      }
    } catch (err) {
      console.error("Mail error:", err);
      setErrorMessage(
        "Something went wrong. Please check your connection or try again."
      );
      setShowModal(true);
    }
  };

  const handleCancel = () => {
    setSubject("");
    setTitle("");
    setMessage("");
  };

  return (
    <AdminDashboardLayout>
      <div className="account-settings-container">
        <div className="account-setting">
          <h2 className="section-header">📢 Send Mail to All Active Users</h2>
          <form onSubmit={handleSubmit} className="form-section">
            <div className="details-form">
              <label>
                Subject:
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </label>

              <label>
                Title of the Message:
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </label>

              <label>
                Message:
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  required
                />
              </label>
            </div>

            <div className="button-group">
              <button type="submit">Send Mail</button>
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
            {showModal && (
              <div className="modal-overlay">
                <div className="modal-content">
                  {errorMessage ? (
                    <>
                      <h3>❌ Mail Failed</h3>
                      <p>{errorMessage}</p>
                    </>
                  ) : (
                    <>
                      <h3>✅ Mail Sent Successfully</h3>
                      <p>{successMessage}</p>
                    </>
                  )}
                  <button
                    className="btn-close"
                    onClick={() => {
                      setShowModal(false);
                      setErrorMessage("");
                      setSuccessMessage("");
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </AdminDashboardLayout>
  );
};

export default SendMailToUsers;
