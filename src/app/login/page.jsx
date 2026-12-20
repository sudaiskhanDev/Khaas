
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
    setSuccess("");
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
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10 sm:px-6 lg:px-8">

      {/* Login Container */}

      <div className="grid w-full max-w-5xl overflow-hidden border border-neutral-200 bg-white lg:grid-cols-2">

        {/* LEFT SIDE - BRAND SECTION */}

        <section className="hidden flex-col justify-between border-r border-neutral-200 bg-neutral-50 p-10 lg:flex xl:p-14">

          {/* Brand */}

          <Link
            href="/"
            aria-label="Khaas Fragrance Home"
            className="inline-flex w-fit flex-col"
          >
            <span className="font-serif text-3xl font-medium tracking-[0.18em] text-neutral-950">
              KHAAS
            </span>

            <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-neutral-500">
              FRAGRANCE
            </span>
          </Link>

          {/* Brand Message */}

          <div className="my-14 max-w-md">

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Administration Portal
            </p>

            <h1 className="font-serif text-4xl font-normal leading-[1.2] tracking-tight text-neutral-950 xl:text-5xl">
              Manage Your

              <span className="mt-2 block italic text-neutral-500">
                Fragrance Business.
              </span>
            </h1>

            <p className="mt-7 max-w-sm text-sm font-light leading-8 text-neutral-500">
              Access your administration panel to manage your
              products, orders, customers and business operations
              in one place.
            </p>

            {/* Brand Detail */}

            <div className="mt-10 border-t border-neutral-200 pt-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                Simplicity. Quality. Elegance.
              </p>
            </div>
          </div>

          {/* Security Footer */}

          <div className="flex items-center gap-3 text-neutral-500">
            <ShieldCheck size={18} strokeWidth={1.5} />

            <span className="text-xs tracking-wide">
              Secure Administrator Access
            </span>
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN FORM */}

        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-12 xl:px-16">

          {/* Mobile Brand */}

          <div className="mb-12 text-center lg:hidden">
            <Link
              href="/"
              aria-label="Khaas Fragrance Home"
              className="inline-flex flex-col"
            >
              <span className="font-serif text-3xl font-medium tracking-[0.18em] text-neutral-950">
                KHAAS
              </span>

              <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-neutral-500">
                FRAGRANCE
              </span>
            </Link>
          </div>

          {/* Form Heading */}

          <div className="mb-9">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Admin Portal
            </p>

            <h2 className="font-serif text-4xl font-normal tracking-tight text-neutral-950 sm:text-5xl">
              Sign In
            </h2>

            <p className="mt-4 text-sm leading-6 text-neutral-500">
              Enter your administrator credentials to continue.
            </p>
          </div>

          {/* Error Message */}

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success Message */}

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700"
            >
              {success}
            </div>
          )}

          {/* Login Form */}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-medium tracking-wide text-neutral-800"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  strokeWidth={1.6}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="h-13 w-full border border-neutral-200 bg-white pl-12 pr-4 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
                />

              </div>
            </div>

            {/* Password */}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-medium tracking-wide text-neutral-800"
              >
                Password
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  strokeWidth={1.6}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="h-13 w-full border border-neutral-200 bg-white pl-12 pr-12 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors duration-200 hover:text-neutral-950 disabled:cursor-not-allowed"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} strokeWidth={1.6} />
                  ) : (
                    <Eye size={19} strokeWidth={1.6} />
                  )}
                </button>

              </div>
            </div>

            {/* Submit Button */}

            <button
              type="submit"
              disabled={loading}
              className="group flex h-13 w-full items-center justify-center gap-3 border border-neutral-950 bg-neutral-950 px-6 text-xs font-medium tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-700 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  SIGNING IN...
                </>
              ) : (
                <>
                  SIGN IN TO DASHBOARD

                  <ArrowRight
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

          </form>

          {/* Register Link */}

          <div className="mt-9 border-t border-neutral-200 pt-7 text-center">
            <p className="text-sm text-neutral-500">
              Don't have an admin account?{" "}

              <Link
                href="/register"
                className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950"
              >
                Register
              </Link>
            </p>
          </div>

          {/* Security Footer */}

          <div className="mt-8 flex items-center justify-center gap-2 text-neutral-400">
            <ShieldCheck size={15} strokeWidth={1.6} />

            <span className="text-[10px] tracking-wide">
              Protected Administrator Authentication
            </span>
          </div>

        </section>
      </div>
    </main>
  );
};

export default LoginPage;
