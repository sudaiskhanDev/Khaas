
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  User,
  Mail,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  UserPlus,
  Loader2,
  ArrowLeft,
} from "lucide-react";

const RegisterPage = () => {
  const router = useRouter();

  // ======================================
  // STATES
  // ======================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    setupKey: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showSetupKey, setShowSetupKey] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ======================================
  // HANDLE INPUT CHANGE
  // ======================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // ======================================
  // REGISTER ADMIN API
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const setupKey = formData.setupKey.trim();

    // Validate required fields
    if (!name || !email || !password || !setupKey) {
      setError("Please fill in all fields.");
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);

      // API Request
      const response = await fetch("/api/auth/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          password,
          setupKey,
        }),
      });

      // Parse response
      const data = await response.json().catch(() => ({}));

      // Debug information
      console.log("Registration API Status:", response.status);
      console.log("Registration API Response:", data);

      // Handle API errors
      if (!response.ok) {
        throw new Error(
          data.message ||
          `Registration failed. Status: ${response.status}`
        );
      }

      // Registration successful
      setSuccess(
        "Registration successful! Redirecting to login..."
      );

      // Clear form
      setFormData({
        name: "",
        email: "",
        password: "",
        setupKey: "",
      });

      // Redirect to login page
      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 1200);

    } catch (err) {
      console.error("Registration Error:", err);

      setError(
        err.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // UI
  // ======================================

  return (
    <main className="min-h-screen bg-[#f8f5ef] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white shadow-2xl rounded-2xl overflow-hidden">

        {/* ======================================
            LEFT SIDE - BRAND SECTION
        ====================================== */}

        <div className="hidden md:flex flex-col justify-between bg-[#241b16] text-[#e8c98b] p-12 relative overflow-hidden">

          <div className="absolute w-80 h-80 rounded-full border border-[#c9a66b]/20 -top-32 -right-32" />

          <div className="absolute w-64 h-64 rounded-full border border-[#c9a66b]/20 -bottom-24 -left-24" />

          <div className="relative z-10">

            <h1 className="text-4xl font-serif tracking-widest">
              KHAAS
            </h1>

            <p className="text-xs tracking-[0.45em] mt-2 text-[#c9a66b]">
              FRAGRANCE
            </p>

          </div>

          <div className="relative z-10">

            <p className="uppercase tracking-[0.3em] text-xs mb-5">
              Exclusive Admin Access
            </p>

            <h2 className="text-4xl font-serif leading-tight mb-6">
              Manage Your
              <br />
              Fragrance
              <br />
              Empire.
            </h2>

            <p className="text-[#d6c4a6] leading-7 text-sm max-w-sm">
              Welcome to the Khaas Fragrance administration
              portal. Create your administrator account to
              manage your store.
            </p>

            <div className="w-20 h-[1px] bg-[#c9a66b] mt-8" />

          </div>

          <p className="relative z-10 text-xs text-[#a99a83] tracking-wider">
            © {new Date().getFullYear()} Khaas Fragrance. All rights reserved.
          </p>

        </div>

        {/* ======================================
            RIGHT SIDE - REGISTER FORM
        ====================================== */}

        <div className="flex items-center justify-center p-6 sm:p-10 md:p-12">

          <div className="w-full max-w-md">

            {/* Back to Home */}

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#786957] hover:text-[#a47b3c] transition mb-8"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            {/* Heading */}

            <div className="mb-8">

              <p className="text-xs uppercase tracking-[0.3em] text-[#b08b50] mb-3">
                Admin Registration
              </p>

              <h2 className="text-3xl font-serif text-[#30251d]">
                Create Account
              </h2>

              <p className="text-sm text-[#81766a] mt-3">
                Register your administrator account to continue.
              </p>

            </div>

            {/* ======================================
                REGISTRATION FORM
            ====================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME */}

              <div>

                <label className="block text-sm font-medium text-[#44372c] mb-2">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className="w-full border border-[#e5ded3] bg-[#fcfaf7] rounded-lg py-3 pl-12 pr-4 text-sm text-[#30251d] outline-none focus:border-[#b08b50] transition"
                    required
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="block text-sm font-medium text-[#44372c] mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full border border-[#e5ded3] bg-[#fcfaf7] rounded-lg py-3 pl-12 pr-4 text-sm text-[#30251d] outline-none focus:border-[#b08b50] transition"
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="block text-sm font-medium text-[#44372c] mb-2">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full border border-[#e5ded3] bg-[#fcfaf7] rounded-lg py-3 pl-12 pr-12 text-sm text-[#30251d] outline-none focus:border-[#b08b50] transition"
                    required
                    minLength={8}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                <p className="text-xs text-[#998b7b] mt-2">
                  Password must contain at least 8 characters.
                </p>

              </div>

              {/* ADMIN SETUP KEY */}

              <div>

                <label className="block text-sm font-medium text-[#44372c] mb-2">
                  Admin Setup Key
                </label>

                <div className="relative">

                  <KeyRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                  />

                  <input
                    type={showSetupKey ? "text" : "password"}
                    name="setupKey"
                    value={formData.setupKey}
                    onChange={handleChange}
                    placeholder="Enter your admin setup key"
                    autoComplete="off"
                    className="w-full border border-[#e5ded3] bg-[#fcfaf7] rounded-lg py-3 pl-12 pr-12 text-sm text-[#30251d] outline-none focus:border-[#b08b50] transition"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowSetupKey(!showSetupKey)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a58b68]"
                    aria-label={showSetupKey ? "Hide setup key" : "Show setup key"}
                  >
                    {showSetupKey ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                <p className="text-xs text-[#998b7b] mt-2">
                  This key is configured in your server environment.
                </p>

              </div>

              {/* ======================================
                  ERROR MESSAGE
              ====================================== */}

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3"
                >
                  {error}
                </div>
              )}

              {/* ======================================
                  SUCCESS MESSAGE
              ====================================== */}

              {success && (
                <div
                  role="status"
                  className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg p-3"
                >
                  {success}
                </div>
              )}

              {/* ======================================
                  SUBMIT BUTTON
              ====================================== */}

              <button
                type="submit"
                disabled={loading || Boolean(success)}
                className="w-full bg-[#30251d] hover:bg-[#49382a] disabled:opacity-60 disabled:cursor-not-allowed text-[#e8c98b] font-medium py-3.5 rounded-lg flex items-center justify-center gap-3 transition duration-300 tracking-wider"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus size={18} />
                    CREATE ACCOUNT
                  </>
                )}

              </button>

            </form>

            {/* LOGIN LINK */}

            <div className="mt-8 text-center">

              <p className="text-sm text-[#81766a]">
                Already have an account?{" "}

                <Link
                  href="/login"
                  className="text-[#a47b3c] font-semibold hover:underline"
                >
                  Login
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default RegisterPage;
