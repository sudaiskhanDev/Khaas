"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  MessageCircle,
  User,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const NavBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const profileRef = useRef(null);
  const searchInputRef = useRef(null);

  // ======================================
  // CONSTANTS
  // ======================================

  const whatsappNumber = "923129169799";
  const whatsappMessage = encodeURIComponent(
    "Assalam o Alaikum! I would like to know more about Khaas Fragrance."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href === "/shop") {
      return (
        pathname === "/shop" ||
        pathname.startsWith("/products")
      );
    }
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  // ======================================
  // AUTH CHECK
  // ======================================

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();
        setAdmin(
          res.ok && data.success && data.admin
            ? data.admin
            : null
        );
      } catch {
        setAdmin(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  // ======================================
  // CLOSE ON ROUTE CHANGE
  // ======================================

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  // ======================================
  // ESCAPE TO CLOSE
  // ======================================

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setSearchOpen(false);
      setProfileOpen(false);
      setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () =>
      window.removeEventListener("keydown", onKey);
  }, []);

  // ======================================
  // CLICK OUTSIDE PROFILE
  // ======================================

  useEffect(() => {
    if (!profileOpen) return;
    const onDown = (e) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () =>
      document.removeEventListener("mousedown", onDown);
  }, [profileOpen]);

  // ======================================
  // FOCUS SEARCH INPUT
  // ======================================

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(
      () => searchInputRef.current?.focus(),
      220
    );
    return () => clearTimeout(t);
  }, [searchOpen]);

  // ======================================
  // BODY SCROLL LOCK
  // ======================================

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  // ======================================
  // LOGOUT
  // ======================================

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      const res = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Logout failed");
      }
      setAdmin(null);
      setProfileOpen(false);
      setMobileMenuOpen(false);
      router.replace("/login");
      router.refresh();
    } catch (err) {
      alert(err.message || "Unable to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  // ======================================
  // TOGGLES
  // ======================================

  const toggleMobileMenu = () => {
    setMobileMenuOpen((v) => !v);
    setSearchOpen(false);
    setProfileOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen((v) => !v);
    setMobileMenuOpen(false);
    setProfileOpen(false);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const adminInitial =
    admin?.name?.trim()?.charAt(0)?.toUpperCase() || "A";

  // ======================================
  // UI
  // ======================================

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">

        <div className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:h-20 lg:px-10">

          {/* ======================================
              LEFT: HAMBURGER + BRAND
          ====================================== */}

          <div className="flex items-center gap-2 sm:gap-3">

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="grid h-10 w-10 place-items-center rounded-full text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 lg:hidden"
              aria-label={
                mobileMenuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={20} strokeWidth={1.6} />
              ) : (
                <Menu size={20} strokeWidth={1.6} />
              )}
            </button>

            <Link
              href="/"
              className="flex flex-col items-start leading-none"
              aria-label="Khaas Fragrance Home"
            >
              <span className="font-serif text-[22px] font-semibold tracking-[0.02em] text-neutral-950 sm:text-[26px]">
                Khaas
              </span>
              <span className="mt-1 text-[7px] font-medium uppercase tracking-[0.42em] text-neutral-500 sm:text-[8px]">
                Fragrance
              </span>
            </Link>

          </div>

          {/* ======================================
              CENTER: NAV LINKS (ABSOLUTE CENTER)
          ====================================== */}

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:flex xl:gap-10"
          >
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={
                  isActive(item.href) ? "page" : undefined
                }
                className={`relative py-2 text-[10px] uppercase tracking-[0.2em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-[#B8955B] after:transition-transform after:duration-300 hover:text-neutral-950 hover:after:origin-left hover:after:scale-x-100 ${
                  isActive(item.href)
                    ? "font-semibold text-neutral-950 after:origin-left after:scale-x-100"
                    : "font-medium text-neutral-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* ======================================
              RIGHT: ICON ACTIONS
          ====================================== */}

          <div className="flex items-center gap-1 sm:gap-1.5">

            {/* SEARCH */}

            <button
              type="button"
              onClick={toggleSearch}
              className="grid h-10 w-10 place-items-center rounded-full text-neutral-800 transition-colors duration-200 hover:bg-neutral-100"
              aria-label={
                searchOpen ? "Close search" : "Open search"
              }
              aria-expanded={searchOpen}
            >
              {searchOpen ? (
                <X size={19} strokeWidth={1.6} />
              ) : (
                <Search size={19} strokeWidth={1.6} />
              )}
            </button>

            {/* WHATSAPP (SM+) */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact on WhatsApp"
              className="hidden h-10 w-10 place-items-center rounded-full text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 sm:grid"
            >
              <MessageCircle size={19} strokeWidth={1.6} />
            </a>

            {/* LOGIN (NOT AUTHENTICATED) */}

            {!authLoading && !admin && (
              <Link
                href="/login"
                aria-label="Login"
                className="grid h-10 w-10 place-items-center rounded-full text-neutral-800 transition-colors duration-200 hover:bg-neutral-100"
              >
                <User size={19} strokeWidth={1.6} />
              </Link>
            )}

            {/* ADMIN ACCOUNT */}

            {!authLoading && admin && (
              <div ref={profileRef} className="relative">

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setSearchOpen(false);
                    setMobileMenuOpen(false);
                  }}
                  className="flex h-10 items-center gap-2 rounded-full px-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 lg:px-3"
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                >
                  <User size={19} strokeWidth={1.6} />
                  <span className="hidden max-w-[90px] truncate text-[11px] font-medium lg:inline">
                    {admin.name}
                  </span>
                </button>

                <div
                  className={`absolute right-0 top-full mt-2 w-60 origin-top-right overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_12px_35px_rgba(0,0,0,0.08)] transition-all duration-200 ${
                    profileOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="border-b border-neutral-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-neutral-900">
                      {admin.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-neutral-500">
                      {admin.email}
                    </p>
                  </div>

                  <Link
                    href="/admin/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-neutral-700 transition-colors hover:bg-neutral-50"
                  >
                    <LayoutDashboard
                      size={16}
                      strokeWidth={1.6}
                    />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 border-t border-neutral-100 px-4 py-3 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 disabled:opacity-50"
                  >
                    <LogOut size={16} strokeWidth={1.6} />
                    {loggingOut
                      ? "Logging out..."
                      : "Logout"}
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>

        {/* ======================================
            SEARCH PANEL
        ====================================== */}

        <div
          className={`grid overflow-hidden border-t border-neutral-100 bg-white transition-all duration-300 ${
            searchOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <form
              action="/shop"
              method="GET"
              onSubmit={() => setSearchOpen(false)}
              className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6"
            >
              <Search
                size={18}
                strokeWidth={1.6}
                className="shrink-0 text-neutral-400"
              />

              <input
                ref={searchInputRef}
                type="search"
                name="search"
                placeholder="Search fragrances..."
                tabIndex={searchOpen ? 0 : -1}
                className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />

              <button
                type="submit"
                tabIndex={searchOpen ? 0 : -1}
                className="shrink-0 rounded-full bg-neutral-950 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#B8955B]"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* ======================================
            MOBILE MENU
        ====================================== */}

        <div
          className={`grid overflow-hidden border-t border-neutral-100 bg-white transition-all duration-300 lg:hidden ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto px-4 py-2 sm:px-6">

              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className={`border-b border-neutral-100 py-4 text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive(item.href)
                      ? "font-semibold text-neutral-950"
                      : "font-medium text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {!authLoading && !admin && (
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full border border-neutral-300 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-800 transition-colors duration-200 hover:border-neutral-900"
                >
                  <User size={16} strokeWidth={1.6} />
                  Login
                </Link>
              )}

              {!authLoading && admin && (
                <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-neutral-950 text-xs font-semibold text-white">
                      {adminInitial}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-neutral-900">
                        {admin.name}
                      </p>
                      <p className="truncate text-xs text-neutral-500">
                        {admin.email}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200 bg-white">
                    <Link
                      href="/admin/dashboard"
                      onClick={closeMobileMenu}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-neutral-700 transition-colors hover:bg-neutral-50"
                    >
                      <LayoutDashboard
                        size={16}
                        strokeWidth={1.6}
                      />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      className="flex w-full items-center gap-3 border-t border-neutral-100 px-4 py-3 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 disabled:opacity-50"
                    >
                      <LogOut
                        size={16}
                        strokeWidth={1.6}
                      />
                      {loggingOut
                        ? "Logging out..."
                        : "Logout"}
                    </button>
                  </div>
                </div>
              )}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-950 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#B8955B]"
              >
                <MessageCircle
                  size={16}
                  strokeWidth={1.6}
                />
                Chat on WhatsApp
              </a>

            </nav>
          </div>
        </div>

      </header>
    </>
  );
};

export default NavBar;