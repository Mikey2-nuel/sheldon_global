"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/signup.css";
import { useRouter } from "next/navigation";

type SignUpFormData = {
  first_name: string;
  last_name: string;
  email: string;
  country: string;
  phone_number: string;
  home_address: string;
  state: string;
  gender: string;
  dob: string;
  city: string;
  password: string;
  confirm_password: string;
};

const SignUpForm: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<SignUpFormData>({
    first_name: "",
    last_name: "",
    email: "",
    gender: "",
    dob: "",
    phone_number: "",
    home_address: "",
    city: "",
    state: "",
    country: "",
    password: "",
    confirm_password: "",
  });

  const [image, setImage] = useState<File | null>(null);

  // const [profilePicFile, setProfilePicFile] = useState<File | null>(null);

  const personalFields: (keyof SignUpFormData)[] = [
    "first_name",
    "last_name",
    "email",
    "gender",
    "dob",
    "phone_number",
    "home_address",
    "city",
    "state",
    "country",
    "password",
    "confirm_password",
  ];

  const formatLabel = (key: string) =>
    key
      .replace(/_/g, " ")
      .replace(/^./, (str) => str.toUpperCase());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
  };

  const renderField = (key: keyof SignUpFormData, value: string) => {
    switch (key) {
      case "gender":
        return (
          <select name={key} value={value} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        );
      case "email":
        return (
          <input
            type="email"
            name={key}
            value={value}
            className="email"
            placeholder={key}
            onChange={handleChange}
            required
          />
        );
      case "dob":
        return (
          <input
            type="date"
            name={key}
            value={value}
            placeholder={key}
            onChange={handleChange}
            required
          />
        );
      case "phone_number":
        return (
          <>
            <input
              type="tel"
              name={key}
              value={value}
              placeholder="(+6598765432)"
              onChange={handleChange}
              required
            />
            <small style={{ color: "#888", fontSize: "12px" }}>
              Format: International (e.g. +6598765432)
            </small>
          </>
        );
      case "password":
      case "confirm_password":
        return (
          <input
            type="password"
            name={key}
            value={value}
            className="password"
            placeholder={key}
            onChange={handleChange}
            required
          />
        );
      default:
        return (
          <input
            type="text"
            name={key}
            value={value}
            placeholder={key}
            onChange={handleChange}
            required
          />
        );
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check for empty fields
    for (const key in formData) {
      if (formData[key as keyof SignUpFormData].trim() === "") {
        toast.error("Please fill out all fields.");
        return;
      }
    }

    // Validate password strength
    const strongPasswordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!strongPasswordRegex.test(formData.password)) {
      toast.error("Password must include uppercase, number, and special character.");
      return;
    }

    // Confirm password match
    if (formData.password !== formData.confirm_password) {
      toast.error("Passwords do not match.");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Validate phone number format
    const phoneRegex = /^\+[1-9]\d{1,14}$/;
    if (!phoneRegex.test(formData.phone_number)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    // Validate profile picture
    if (!image) {
      toast.error("Please upload a profile picture.");
      return;
    }

    // Prepare FormData
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, String(value));
    });
    data.append("profile_pic", image);

    try {
      const res = await fetch("http://localhost:8000/api/user/signup", {
        method: "POST",
        body: data,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to register user");
      }

      const result = await res.json();
      console.log("Upload result:", result);

      toast.success("User registered successfully!", {
        style: {
          borderRadius: "8px",
          background: "#333",
          color: "#fff",
        },
      });

      setTimeout(() => {
        router.push("/pages/signin");
      }, 1500);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <main>
      <Navbar />

      <section className="sign-in-cont">
        <div className="signinform">
          <h1>Sheldon Global</h1>
          <form onSubmit={handleSubmit}>
            <section>
              <h2>Personal Details</h2>
              <div className="sub-section">
                {personalFields.map((key) => (
                  <div key={key} className="second-sub-section">
                    <label htmlFor={key}>{formatLabel(key)}</label>
                    {renderField(key, formData[key])}
                  </div>
                ))}

                {/* Profile Pic Upload */}
                <div className="second-sub-section">
                  <label htmlFor="profile_pic">Profile Picture</label>
                  <input
                    type="file"
                    name="profile_pic"
                    onChange={handleFileChange}
                    accept="image/*"
                    required
                  />
                </div>
              </div>
            </section>

            <button type="submit">Submit</button>

            <div className="no-account">
              <p>Already have an account?</p>
              <a href="/pages/signin">Sign In</a>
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

export default SignUpForm;
