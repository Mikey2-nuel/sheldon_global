"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/signin.css";

const SignInUser = () => {
  const router = useRouter();

  type SignInFormData = {
    email: string;
    password: string;
  };

  const [formData, setFormData] = useState<SignInFormData>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok || !result.token || !result.user) {
        throw new Error(
          result.error || "Invalid credentials or expired token."
        );
      }

      const { token, user, redirect } = result;

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id.toString());

      toast.success("Signed in successfully!", {
        style: {
          borderRadius: "8px",
          background: "#333",
          color: "#fff",
        },
      });

      setTimeout(() => {
        router.push(redirect);
      }, 1500);
    } catch (error) {
      console.error("Login error:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");
      toast.error(
        error instanceof Error
          ? error.message
          : "Invalid credentials or expired token.",
        {
          style: {
            borderRadius: "8px",
            background: "#ff4d4f",
            color: "#fff",
          },
        }
      );
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const validateToken = async () => {
      if (!token || !role) return;

      try {
        const res = await fetch("http://localhost:8000/api/user/dashboard", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const redirectPath =
            role === "admin"
              ? "/pages/admin-overview"
              : "/pages/user-dashboard";
          router.push(redirectPath);
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
        }
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
      }
    };

    validateToken();
  }, []);

  return (
    <main>
      <Navbar />

      <section className="sign-in-cont">
        <div className="signinform">
          <h1>Sheldon Global</h1>
          <form className="form space-y-4 max-w-xl" onSubmit={handleSubmit}>
            <label htmlFor="email" className="label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email Address"
              autoComplete="off"
              className="input email"
              onChange={handleChange}
              required
            />

            <label htmlFor="password" className="label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              autoComplete="new-password"
              className="input password"
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
            >
              Sign In
            </button>

            <div className="no-account">
              <p>Don't have an account?</p>
              <a href="/pages/signup">Sign Up</a>
            </div>

            <div className="forget-password">
              <p>Forgot Password?</p>
              <a href="/forgot-password">Click Here</a>
            </div>
          </form>
        </div>
      </section>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </main>
  );
};

export default SignInUser;
