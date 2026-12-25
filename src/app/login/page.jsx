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

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ======================================
  // HANDLERS
  // ======================================

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      setSuccess("Login successful! Redirecting...");

      setFormData({ email: "", password: "" });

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

  const inputClass =
    "h-12 w-full rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#B8955B] focus:ring-4 focus:ring-[#B8955B]/15 disabled:cursor-not-allowed disabled:bg-neutral-50";

  // ======================================
  // UI
  // ======================================

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10 sm:px-6 lg:px-8">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_24px_70px_-40px_rgba(0,0,0,0.2)] lg:grid-cols-2">

        {/* ======================================
            LEFT — BRAND / VISUAL PANEL
            (Hero / About cream frame style)
        ====================================== */}

        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F5EFE3] via-[#EFE9DC] to-[#E5DAC5] p-10 lg:flex xl:p-14">

          {/* Soft gold glows */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#B8955B]/20 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#B8955B]/15 blur-3xl"
          />

          {/* Brand */}

          <Link
            href="/"
            aria-label="Khaas Fragrance Home"
            className="relative inline-flex w-fit flex-col items-start leading-none"
          >
            <span className="font-serif text-[26px] font-semibold tracking-[0.02em] text-neutral-950 sm:text-[28px]">
              Khaas
            </span>
            <span className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.42em] text-neutral-500 sm:text-[9px]">
              Fragrance
            </span>
          </Link>

          {/* Brand message */}

          <div className="relative my-14 max-w-md">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B8955B]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
                Administration Portal
              </p>
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-neutral-950 xl:text-5xl">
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

            <div className="mt-10 flex items-center gap-3">
              <span className="h-px w-10 bg-neutral-950/25" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-600">
                Simplicity · Quality · Elegance
              </p>
            </div>
          </div>

          {/* Security footer */}

          <div className="relative flex items-center gap-3 text-neutral-500">
            <ShieldCheck size={17} strokeWidth={1.5} />
            <span className="text-[11px] tracking-wide">
              Secure Administrator Access
            </span>
          </div>

        </section>

        {/* ======================================
            RIGHT — LOGIN FORM
        ====================================== */}

        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-10 xl:px-14">

          {/* Mobile brand */}

          <div className="mb-10 text-center lg:hidden">
            <Link
              href="/"
              aria-label="Khaas Fragrance Home"
              className="inline-flex flex-col items-center leading-none"
            >
              <span className="font-serif text-[24px] font-semibold tracking-[0.02em] text-neutral-950">
                Khaas
              </span>
              <span className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.42em] text-neutral-500">
                Fragrance
              </span>
            </Link>
          </div>

          {/* Eyebrow */}

          <div className="hero-reveal hero-delay-1 mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B8955B]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
              Admin Portal
            </p>
          </div>

          {/* Heading */}

          <div className="hero-reveal hero-delay-2 mb-9">
            <h2 className="font-serif text-4xl font-medium tracking-[-0.02em] text-neutral-950 sm:text-5xl">
              Sign In
            </h2>

            <p className="mt-4 text-sm font-light leading-7 text-neutral-500">
              Enter your administrator credentials to continue.
            </p>
          </div>

          {/* Error */}

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success */}

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 rounded-xl border border-[#B8955B]/30 bg-[#F5EFE3] px-4 py-3 text-sm text-neutral-700"
            >
              {success}
            </div>
          )}

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="hero-reveal hero-delay-3 space-y-5"
          >

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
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
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={17}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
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
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  disabled={loading}
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-neutral-400 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950 disabled:cursor-not-allowed"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.6} />
                  ) : (
                    <Eye size={18} strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="group mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-neutral-950 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#B8955B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-neutral-950"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In To Dashboard

                  <ArrowRight
                    size={16}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

          </form>

          {/* Register link */}

          <div className="hero-reveal hero-delay-4 mt-8 border-t border-neutral-200 pt-6 text-center">

            <p className="text-sm text-neutral-500">
              Don&apos;t have an admin account?{" "}

              <Link
                href="/register"
                className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-[#B8955B] hover:text-[#B8955B]"
              >
                Register
              </Link>
            </p>

          </div>

          {/* Security */}

          <div className="hero-reveal hero-delay-5 mt-7 flex items-center justify-center gap-2 text-neutral-400">

            <ShieldCheck size={15} strokeWidth={1.6} />

            <span className="text-[10px] uppercase tracking-[0.18em]">
              Protected Administrator Authentication
            </span>

          </div>

        </section>
      </div>
    </main>
  );
};

export default LoginPage;