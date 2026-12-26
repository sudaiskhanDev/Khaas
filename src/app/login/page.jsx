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
        throw new Error(data.message || "Login failed. Please try again.");
      }

      setSuccess("Login successful! Redirecting...");
      setFormData({ email: "", password: "" });

      setTimeout(() => {
        router.replace("/admin/dashboard");
      }, 800);
    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-12 w-full rounded-lg border border-[#E5E0D8] bg-white pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition-all duration-200 placeholder:text-[#9E9A93] hover:border-[#C9C3B8] focus:border-[#1A1A1A] focus:ring-4 focus:ring-[#1A1A1A]/10 disabled:cursor-not-allowed disabled:bg-[#FAF9F7]";

  // ======================================
  // UI
  // ======================================
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F1ED] px-4 py-10 sm:px-6 lg:px-8">
      {/* Simple CSS Animations */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .login-fade { animation: fadeUp 0.6s ease-out both; }
        .login-d1 { animation-delay: 0.06s; }
        .login-d2 { animation-delay: 0.16s; }
        .login-d3 { animation-delay: 0.26s; }
        .login-d4 { animation-delay: 0.36s; }
        .login-d5 { animation-delay: 0.46s; }
      `}</style>

      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-[0_12px_40px_rgba(26,26,26,0.06)] lg:grid-cols-2">
        {/* ======================================
            LEFT — BRAND PANEL (WARM STONE)
        ====================================== */}
        <section className="relative hidden flex-col justify-between border-r border-[#E5E0D8] bg-[#F3F1ED] p-10 lg:flex xl:p-12">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Khaas Fragrance Home"
            className="inline-flex items-baseline gap-1.5"
          >
            <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#1A1A1A]">
              Khaas
            </span>
            <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
              Fragrance
            </span>
          </Link>

          {/* Brand Message */}
          <div className="my-12 max-w-md">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
              Administration Portal
            </p>

            <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
              Manage Your Fragrance Business.
            </h1>

            <p className="mt-4 text-[14px] leading-7 text-[#6F6C66]">
              Access your administration panel to manage products, orders,
              customers and business operations in one place.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B8B2A8]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6F6C66]">
                Simplicity · Quality · Elegance
              </p>
            </div>
          </div>

          {/* Security Footer */}
          <div className="flex items-center gap-2.5 text-[#6F6C66]">
            <ShieldCheck size={17} strokeWidth={1.7} />
            <span className="text-[12px]">
              Secure Administrator Access
            </span>
          </div>
        </section>

        {/* ======================================
            RIGHT — LOGIN FORM
        ====================================== */}
        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-10 xl:px-14">
          {/* Mobile Brand */}
          <div className="mb-8 text-center lg:hidden">
            <Link
              href="/"
              aria-label="Khaas Fragrance Home"
              className="inline-flex items-baseline gap-1.5"
            >
              <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#1A1A1A]">
                Khaas
              </span>
              <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
                Fragrance
              </span>
            </Link>
          </div>

          {/* Eyebrow */}
          <div className="login-fade login-d1 mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#B8B2A8]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
              Admin Portal
            </p>
          </div>

          {/* Heading */}
          <div className="login-fade login-d2 mb-8">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.025em] text-[#1A1A1A]">
              Sign In
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-[#6F6C66]">
              Enter your administrator credentials to continue.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              role="status"
              aria-live="polite"
              className="mb-5 rounded-lg border border-[#E5E0D8] bg-[#F3F1ED] px-4 py-3 text-sm text-[#1A1A1A]"
            >
              {success}
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="login-fade login-d3 space-y-5"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  strokeWidth={1.7}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8680]"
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
                className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={17}
                  strokeWidth={1.7}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8680]"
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
                  className="absolute right-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#6F6C66] transition-colors hover:bg-[#F3F1ED] hover:text-[#1A1A1A] disabled:cursor-not-allowed"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.7} />
                  ) : (
                    <Eye size={18} strokeWidth={1.7} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-2 flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#1A1A1A] px-6 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#333333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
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
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </form>

          {/* Register link */}
          <div className="login-fade login-d4 mt-7 border-t border-[#EFECE6] pt-5 text-center">
            <p className="text-[13px] text-[#6F6C66]">
              Don&apos;t have an admin account?{" "}
              <Link
                href="/register"
                className="font-medium text-[#1A1A1A] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:decoration-[#1A1A1A]"
              >
                Register
              </Link>
            </p>
          </div>

          {/* Security */}
          <div className="login-fade login-d5 mt-6 flex items-center justify-center gap-2 text-[#8A8680]">
            <ShieldCheck size={15} strokeWidth={1.7} />
            <span className="text-[11px] uppercase tracking-[0.14em]">
              Protected Administrator Authentication
            </span>
          </div>
        </section>
      </div>
    </main>
  );
};

export default LoginPage;