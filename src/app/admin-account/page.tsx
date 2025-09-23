"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../admin-dashboard-layout/layout";
import "../styles/account.css";

type SecuritySettings = {
  saveLogs: boolean;
  emailAlerts: boolean;
  twoFAEnabled: boolean;
};

export default function AccountSettings() {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const [activeTab, setActiveTab] = useState<
    "details" | "password" | "security" | "activity"
  >("details");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [homeAddress, setHomeAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [saveLogs, setSaveLogs] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [lastChanged, setLastChanged] = useState("N/A");
  const [activityLogs, setActivityLogs] = useState([]);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!token) return;

    async function fetchDetails() {
      const res = await fetch("http://localhost:8000/api/account", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setFirstName(data.first_name || "");
      setLastName(data.last_name || "");
      setEmail(data.email || "");
      setPhoneNumber(data.phone_number || "");
      setHomeAddress(data.home_address || "");
      setCity(data.city || "");
      setState(data.state || "");
      setCountry(data.country || "");
    }

    async function fetchSecuritySettings() {
      const res = await fetch(
        "http://localhost:8000/api/user/account/security",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      setSaveLogs(data.saveLogs);
      setEmailAlerts(data.emailAlerts);
      setTwoFAEnabled(data.twoFAEnabled);
      setLastChanged(data.lastChanged || "N/A");
    }

    async function fetchActivityLogs() {
      const res = await fetch(
        "http://localhost:8000/api/user/account/activity",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      const logsArray = Array.isArray(data) ? data : data.logs || [];
      setActivityLogs(logsArray.slice(0, 20));
    }

    fetchDetails();
    fetchSecuritySettings();
    fetchActivityLogs();
  }, [token]);

  const handleDetailsUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/api/account/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          phone_number: phoneNumber,
          home_address: homeAddress,
          city,
          state,
          country,
        }),
      });

      if (res.ok) {
        setSuccess("Details updated successfully.");
        setError("");
      } else {
        const errorData = await res.json();
        setError(errorData.error || "Failed to update details.");
        setSuccess("");
      }
    } catch (err) {
      setError("Something went wrong while updating details.");
      setSuccess("");
    } finally {
      setShowModal(true);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError("All password fields are required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    const res = await fetch(
      "http://localhost:8000/api/account/change-password",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ oldPassword, newPassword }),
      }
    );

    if (res.ok) {
      setSuccess("Password changed successfully.");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setError("Failed to change password.");
      setSuccess("");
    }
    setShowModal(true);
  };

  const handleClearLogs = async () => {
    await fetch("http://localhost:8000/api/user/account/activity/clear", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setActivityLogs([]);
  };

  const handleToggle2FA = async () => {
    const res = await fetch(
      "http://localhost:8000/api/user/account/toggle-2fa",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    if (res.ok) {
      const data = await res.json();
      setTwoFAEnabled(data.twoFAEnabled);
      setLastChanged(new Date().toLocaleString());
    }
  };

  const updateSecuritySettings = async (settings: SecuritySettings) => {
    await fetch("http://localhost:8000/api/user/account/security/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(settings),
    });
  };

  // Add toggle handlers that persist settings
  const handleSaveLogsToggle = () => {
    const newValue = !saveLogs;
    setSaveLogs(newValue);
    updateSecuritySettings({ saveLogs: newValue, emailAlerts, twoFAEnabled });
  };

  const handleEmailAlertsToggle = () => {
    const newValue = !emailAlerts;
    setEmailAlerts(newValue);
    updateSecuritySettings({ saveLogs, emailAlerts: newValue, twoFAEnabled });
  };

  return (
    <AdminDashboardLayout>
      <div className="account-settings-container">
        <div className="tab-nav">
          <button
            className={activeTab === "details" ? "active-tab" : ""}
            onClick={() => setActiveTab("details")}
          >
            Personal Details
          </button>
          <button
            className={activeTab === "password" ? "active-tab" : ""}
            onClick={() => setActiveTab("password")}
          >
            Change Password
          </button>
          <button
            className={activeTab === "security" ? "active-tab" : ""}
            onClick={() => setActiveTab("security")}
          >
            Security Settings
          </button>

          <button
            className={activeTab === "activity" ? "active-tab" : ""}
            onClick={() => setActiveTab("activity")}
          >
            Activity Logs
          </button>
        </div>

        {activeTab === "details" && (
          <div className="account-setting">
            <h2 className="section-header">Edit Personal Details</h2>
            <form onSubmit={handleDetailsUpdate} className="form-section">
              <div className="details-form">
                <label>
                  First Name:
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </label>

                <label>
                  Last Name:
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </label>

                <label>
                  Email Address:
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <label>
                  Phone Number:
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </label>

                <label>
                  Home Address:
                  <input
                    type="text"
                    value={homeAddress}
                    onChange={(e) => setHomeAddress(e.target.value)}
                  />
                </label>

                <label>
                  City:
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </label>

                <label>
                  State:
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </label>

                <label>
                  Country:
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </label>
              </div>
              <div className="button-group">
                <button type="submit">Update</button>
              </div>
              {showModal && (
                <div className="modal-overlay">
                  <div className="modal-content">
                    {success && <p className="success-message">{success}</p>}
                    {error && <p className="error-message">{error}</p>}
                    <div className="modal-actions">
                      <button
                        onClick={() => setShowModal(false)}
                        className="btn-close"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}

        {activeTab === "password" && (
          <div className="account-setting">
            <h2 className="section-header">Change Password</h2>
            <form onSubmit={handlePasswordChange} className="form-section">
              <div className="password-form">
                <label>
                  Old Password:
                  <input
                    type="password"
                    value={oldPassword}
                    placeholder="old password"
                    onChange={(e) => setOldPassword(e.target.value)}
                  />
                </label>

                <label>
                  New Password:
                  <input
                    type="password"
                    value={newPassword}
                    placeholder="new password"
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </label>

                <label>
                  Confirm New Password:
                  <input
                    type="password"
                    value={confirmPassword}
                    placeholder="confirm password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </label>
              </div>
              <div className="button-group">
                <button type="submit">Change Password</button>
              </div>
              {showModal && (
                <div className="modal-overlay">
                  <div className="modal-content">
                    {success && <p className="success-message">{success}</p>}
                    {error && <p className="error-message">{error}</p>}
                    <div className="modal-actions">
                      <button
                        onClick={() => setShowModal(false)}
                        className="btn-close"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}

        {activeTab === "security" && (
          <div className="account-setting">
            <h2 className="section-header">Security Settings</h2>
            <p>These settings are what helps you keep your account secure.</p>

            <div className="security-options">
              <div className="toggle-input-para">
                <label className="toggle">
                  Save my Activity Logs
                  <input
                    type="checkbox"
                    checked={saveLogs}
                    onChange={() => {
                      const newValue = !saveLogs;
                      setSaveLogs(newValue);
                      updateSecuritySettings({
                        saveLogs: newValue,
                        emailAlerts,
                        twoFAEnabled,
                      });
                    }}
                  />
                  <span className="slider"></span>
                </label>
                <p>
                  Save all activity logs including unusual activity detected.
                </p>
              </div>

              <div className="toggle-input-para">
                <label className="toggle">
                  Email me if encounter unusual activity
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={() => {
                      const newValue = !emailAlerts;
                      setEmailAlerts(newValue);
                      updateSecuritySettings({
                        saveLogs,
                        emailAlerts: newValue,
                        twoFAEnabled,
                      });
                    }}
                  />
                  <span className="slider"></span>
                </label>
                <p>
                  You will get email notifications whenever invalid login
                  activity is detected.
                </p>
              </div>

              <p>Last changed: {lastChanged}</p>

              <div className="toggle-input-para">
                <div className="two-fa-section">
                  <p>
                    2FA Authentication {twoFAEnabled ? "Enabled" : "Disabled"}
                  </p>
                  <button onClick={handleToggle2FA}>
                    {twoFAEnabled ? "Disable 2FA" : "Enable 2FA"}
                  </button>
                </div>
                <p>
                  Secure your account with 2FA security. When it is activated
                  you will need to enter not only your password, but also a
                  special code using your mobile.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "activity" && (
          <div className="account-setting">
            <h2 className="section-header">Activity Logs</h2>
            <p>Here is your last 20 login activities log.</p>
            <button onClick={handleClearLogs}>Clear log</button>

            <table className="activity-log-table">
              <thead>
                <tr>
                  <th>Browser</th>
                  <th>IP</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {activityLogs.map((log: any, index) => (
                  <tr key={index}>
                    <td>{log.browser}</td>
                    <td>{log.ip}</td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminDashboardLayout>
  );
}
