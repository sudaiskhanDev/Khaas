
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Sparkles,
} from "lucide-react";

const LoginPage = () => {
  const router = useRouter();

  // Form states
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    // Basic validation
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      setSuccess("Login successful! Redirecting...");

      // Clear password from form state
      setFormData({
        email: "",
        password: "",
      });

      // Redirect to admin dashboard
      setTimeout(() => {
        router.replace("/admin/dashboard");
      }, 800);

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f5ef] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#e8dfd0]">

        {/* LEFT SIDE - BRAND SECTION */}

        <div className="hidden lg:flex relative flex-col justify-between bg-[#211810] text-[#f8f1e5] p-12 overflow-hidden">

          <div className="absolute inset-0 opacity-20">
            <div className="absolute w-80 h-80 rounded-full border border-[#c8a46a] -top-20 -left-20" />
            <div className="absolute w-96 h-96 rounded-full border border-[#c8a46a] -bottom-32 -right-20" />
            <div className="absolute w-64 h-64 rounded-full border border-[#c8a46a] top-1/3 left-1/3" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#c8a46a] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#c8a46a]" />
              </div>

              <div>
                <h1 className="text-2xl font-serif tracking-[0.25em]">
                  KHAAS
                </h1>
                <p className="text-[9px] tracking-[0.4em] text-[#c8a46a]">
                  FRAGRANCE
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="text-xs tracking-[0.4em] text-[#c8a46a] uppercase mb-5">
              Welcome Back
            </p>

            <h2 className="text-5xl font-serif leading-tight mb-6">
              Manage Your
              <span className="block italic text-[#c8a46a]">
                Fragrance Empire.
              </span>
            </h2>

            <p className="text-[#c7bcae] leading-8 text-sm">
              Access your exclusive administration panel and manage
              your products, orders, customers, and business operations
              with confidence.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-xs text-[#b9aa96]">
            <ShieldCheck className="w-5 h-5 text-[#c8a46a]" />
            <span>Secure Administrator Access</span>
          </div>

        </div>

        {/* RIGHT SIDE - LOGIN FORM */}

        <div className="p-7 sm:p-12 lg:p-16 flex flex-col justify-center">

          {/* Mobile Brand */}

          <div className="lg:hidden flex justify-center mb-10">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#211810] flex items-center justify-center mb-3">
                <Sparkles className="w-7 h-7 text-[#c8a46a]" />
              </div>

              <h1 className="text-2xl font-serif tracking-[0.25em] text-[#211810]">
                KHAAS
              </h1>

              <p className="text-[9px] tracking-[0.4em] text-[#a88752]">
                FRAGRANCE
              </p>
            </div>
          </div>

          <div className="mb-9">
            <p className="text-xs font-semibold tracking-[0.3em] text-[#a88752] uppercase mb-3">
              Admin Portal
            </p>

            <h2 className="text-4xl font-serif text-[#211810] mb-3">
              Sign In
            </h2>

            <p className="text-sm text-[#82776b]">
              Enter your administrator credentials to continue.
            </p>
          </div>

          {/* Error Message */}

          {error && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}

          {success && (
            <div className="mb-5 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
              {success}
            </div>
          )}

          {/* Login Form */}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#493a2d] mb-2"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a88752]" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e2d8c9] bg-[#fcfaf7] text-[#211810] outline-none focus:border-[#a88752] focus:ring-2 focus:ring-[#a88752]/20 transition"
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#493a2d] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a88752]" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full h-14 pl-12 pr-12 rounded-xl border border-[#e2d8c9] bg-[#fcfaf7] text-[#211810] outline-none focus:border-[#a88752] focus:ring-2 focus:ring-[#a88752]/20 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a88752] hover:text-[#211810]"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 flex items-center justify-center gap-3 rounded-xl bg-[#211810] text-white font-medium tracking-wide hover:bg-[#3a2a1d] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

          </form>

          {/* Register Link */}

          <div className="mt-9 pt-7 border-t border-[#eee6da] text-center">
            <p className="text-sm text-[#82776b]">
              Don't have an admin account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#a88752] hover:text-[#211810] transition"
              >
                Register
              </Link>
            </p>
          </div>

          {/* Footer */}

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#a69a8b]">
            <ShieldCheck className="w-4 h-4" />
            Protected Administrator Authentication
          </div>

        </div>
      </div>
    </main>
  );
};

export default LoginPage;
