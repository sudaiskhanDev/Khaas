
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
  ShieldCheck,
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
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10 sm:px-6 lg:px-8">

      {/* Registration Container */}

      <div className="grid w-full max-w-5xl overflow-hidden border border-neutral-200 bg-white lg:grid-cols-2">

        {/* ======================================
            LEFT SIDE - BRAND SECTION
        ====================================== */}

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
              Exclusive Admin Access
            </p>

            <h1 className="font-serif text-4xl font-normal leading-[1.2] tracking-tight text-neutral-950 xl:text-5xl">
              Build Your

              <span className="mt-2 block italic text-neutral-500">
                Fragrance Business.
              </span>
            </h1>

            <p className="mt-7 max-w-sm text-sm font-light leading-8 text-neutral-500">
              Welcome to the Khaas Fragrance administration
              portal. Create your administrator account to
              manage your store and business operations.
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
              Secure Administrator Registration
            </span>
          </div>

        </section>

        {/* ======================================
            RIGHT SIDE - REGISTER FORM
        ====================================== */}

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-12 xl:px-16">

          <div className="w-full max-w-md">

            {/* Back to Home */}

            <Link
              href="/"
              className="mb-9 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
            >
              <ArrowLeft size={15} strokeWidth={1.7} />
              Back to Home
            </Link>

            {/* Mobile Brand */}

            <div className="mb-10 text-center lg:hidden">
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

            {/* Heading */}

            <div className="mb-8">

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
                Admin Registration
              </p>

              <h2 className="font-serif text-4xl font-normal tracking-tight text-neutral-950 sm:text-5xl">
                Create Account
              </h2>

              <p className="mt-4 text-sm leading-6 text-neutral-500">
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

                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium tracking-wide text-neutral-800"
                >
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    strokeWidth={1.6}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    disabled={loading}
                    required
                    className="h-12 w-full border border-neutral-200 bg-white pl-12 pr-4 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
                  />

                </div>

              </div>

              {/* EMAIL */}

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
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    disabled={loading}
                    required
                    className="h-12 w-full border border-neutral-200 bg-white pl-12 pr-4 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
                  />

                </div>

              </div>

              {/* PASSWORD */}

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
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    disabled={loading}
                    required
                    minLength={8}
                    className="h-12 w-full border border-neutral-200 bg-white pl-12 pr-12 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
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
                      <EyeOff size={18} strokeWidth={1.6} />
                    ) : (
                      <Eye size={18} strokeWidth={1.6} />
                    )}
                  </button>

                </div>

                <p className="mt-2 text-[11px] text-neutral-400">
                  Password must contain at least 8 characters.
                </p>

              </div>

              {/* ADMIN SETUP KEY */}

              <div>

                <label
                  htmlFor="setupKey"
                  className="mb-2 block text-xs font-medium tracking-wide text-neutral-800"
                >
                  Admin Setup Key
                </label>

                <div className="relative">

                  <KeyRound
                    size={18}
                    strokeWidth={1.6}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                  />

                  <input
                    id="setupKey"
                    type={showSetupKey ? "text" : "password"}
                    name="setupKey"
                    value={formData.setupKey}
                    onChange={handleChange}
                    placeholder="Enter your admin setup key"
                    autoComplete="off"
                    disabled={loading}
                    required
                    className="h-12 w-full border border-neutral-200 bg-white pl-12 pr-12 text-sm text-neutral-950 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:bg-neutral-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowSetupKey(!showSetupKey)}
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors duration-200 hover:text-neutral-950 disabled:cursor-not-allowed"
                    aria-label={
                      showSetupKey ? "Hide setup key" : "Show setup key"
                    }
                  >
                    {showSetupKey ? (
                      <EyeOff size={18} strokeWidth={1.6} />
                    ) : (
                      <Eye size={18} strokeWidth={1.6} />
                    )}
                  </button>

                </div>

                <p className="mt-2 text-[11px] text-neutral-400">
                  This key is configured in your server environment.
                </p>

              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* SUCCESS MESSAGE */}

              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700"
                >
                  {success}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading || Boolean(success)}
                className="group flex h-13 w-full items-center justify-center gap-3 border border-neutral-950 bg-neutral-950 px-6 text-xs font-medium tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-700 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    CREATING ACCOUNT...
                  </>
                ) : (
                  <>
                    <UserPlus
                      size={17}
                      strokeWidth={1.7}
                    />

                    CREATE ACCOUNT
                  </>
                )}

              </button>

            </form>

            {/* LOGIN LINK */}

            <div className="mt-8 border-t border-neutral-200 pt-7 text-center">

              <p className="text-sm text-neutral-500">
                Already have an account?{" "}

                <Link
                  href="/login"
                  className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950"
                >
                  Login
                </Link>

              </p>

            </div>

            {/* FOOTER */}

            <div className="mt-8 flex items-center justify-center gap-2 text-neutral-400">

              <ShieldCheck size={15} strokeWidth={1.6} />

              <span className="text-[10px] tracking-wide">
                Protected Administrator Registration
              </span>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
};

export default RegisterPage;
