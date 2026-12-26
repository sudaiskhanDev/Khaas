"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  User,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

// ======================================
// CUSTOM WHATSAPP SVG ICON
// ======================================
const WhatsAppIcon = ({ size = 18, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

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
      return pathname === "/shop" || pathname.startsWith("/products");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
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
          res.ok && data.success && data.admin ? data.admin : null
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
    return () => window.removeEventListener("keydown", onKey);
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
    return () => document.removeEventListener("mousedown", onDown);
  }, [profileOpen]);

  // ======================================
  // FOCUS SEARCH INPUT
  // ======================================
  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(
      () => searchInputRef.current?.focus(),
      200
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
    <header className="sticky top-0 z-50 w-full bg-[#F3F1ED]/95 px-3 pt-3 pb-2 backdrop-blur-md sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-[1400px]">
        {/* ======================================
            FLOATING WHITE MINIMAL NAVBAR (KORAVALAB STYLE)
        ====================================== */}
        <div className="flex h-14 items-center justify-between rounded-2xl border border-[#E5E0D8] bg-white px-4 shadow-[0_2px_12px_rgba(26,26,26,0.04)] sm:h-16 sm:px-6 lg:px-8">
          {/* LEFT: MOBILE MENU + WORDMARK */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="grid h-9 w-9 place-items-center rounded-full text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED] lg:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={20} strokeWidth={1.7} />
              ) : (
                <Menu size={20} strokeWidth={1.7} />
              )}
            </button>

            <Link
              href="/"
              className="flex items-baseline gap-1.5"
              aria-label="Khaas Fragrance Home"
            >
              <span className="text-[19px] font-semibold tracking-[-0.02em] text-[#1A1A1A] sm:text-[21px]">
                Khaas
              </span>
              <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#8A8680] sm:text-[14px]">
                Fragrance
              </span>
            </Link>
          </div>

          {/* CENTER: MINIMAL NAV LINKS */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[14px] transition-colors duration-200 ${
                    active
                      ? "font-medium text-[#1A1A1A] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-full after:bg-[#1A1A1A]"
                      : "font-normal text-[#6F6C66] hover:text-[#1A1A1A]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: UTILITY ACTIONS */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Search Toggle */}
            <button
              type="button"
              onClick={toggleSearch}
              className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
                searchOpen
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#1A1A1A] hover:bg-[#F3F1ED]"
              }`}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
            >
              {searchOpen ? (
                <X size={18} strokeWidth={1.7} />
              ) : (
                <Search size={18} strokeWidth={1.7} />
              )}
            </button>

            {/* WhatsApp Direct Link */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-full text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
            >
              <WhatsAppIcon size={17} />
            </a>

            {/* Login (Not Authenticated) */}
            {!authLoading && !admin && (
              <Link
                href="/login"
                aria-label="Login"
                className="ml-1 inline-flex h-9 items-center gap-2 rounded-full bg-[#1A1A1A] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#333333]"
              >
                <User size={15} strokeWidth={1.8} />
                <span>Login</span>
              </Link>
            )}

            {/* Admin Profile Dropdown */}
            {!authLoading && admin && (
              <div ref={profileRef} className="relative ml-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setSearchOpen(false);
                    setMobileMenuOpen(false);
                  }}
                  className="flex h-9 items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FAF9F7] px-2.5 text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1A1A1A] text-[11px] font-semibold text-white">
                    {adminInitial}
                  </span>
                  <span className="hidden max-w-[90px] truncate text-[12px] font-medium sm:inline">
                    {admin.name}
                  </span>
                </button>

                <div
                  className={`absolute right-0 top-full mt-2.5 w-60 origin-top-right overflow-hidden rounded-xl border border-[#E5E0D8] bg-white shadow-[0_12px_32px_rgba(26,26,26,0.10)] transition-all duration-200 ${
                    profileOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="border-b border-[#EFECE6] bg-[#FAF9F7] px-4 py-3">
                    <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                      {admin.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#6F6C66]">
                      {admin.email}
                    </p>
                  </div>

                  <div className="p-1.5">
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
                    >
                      <LayoutDashboard size={16} strokeWidth={1.7} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED] disabled:opacity-50"
                    >
                      <LogOut size={16} strokeWidth={1.7} />
                      {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ======================================
            EXPANDABLE SEARCH BAR (CLEAN WHITE CARD)
        ====================================== */}
        <div
          className={`grid overflow-hidden transition-all duration-300 ${
            searchOpen
              ? "mt-2 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <form
              action="/shop"
              method="GET"
              onSubmit={() => setSearchOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-[#E5E0D8] bg-white px-4 py-2.5 shadow-sm sm:px-5"
            >
              <Search
                size={17}
                strokeWidth={1.7}
                className="shrink-0 text-[#8A8680]"
              />
              <input
                ref={searchInputRef}
                type="search"
                name="search"
                placeholder="Search fragrances, notes, batches..."
                tabIndex={searchOpen ? 0 : -1}
                className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#9E9A93]"
              />
              <button
                type="submit"
                tabIndex={searchOpen ? 0 : -1}
                className="shrink-0 rounded-full bg-[#1A1A1A] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#333333]"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* ======================================
            MOBILE MENU CARD (CLEAN MINIMAL)
        ====================================== */}
        <div
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            mobileMenuOpen
              ? "mt-2 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-[0_12px_32px_rgba(26,26,26,0.08)]">
            <nav className="flex max-h-[calc(100dvh-6rem)] flex-col overflow-y-auto p-4">
              {navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMobileMenu}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    className={`flex items-center justify-between border-b border-[#F3F1ED] py-3.5 text-[14px] transition-colors last:border-b-0 ${
                      active
                        ? "font-semibold text-[#1A1A1A]"
                        : "font-normal text-[#6F6C66] hover:text-[#1A1A1A]"
                    }`}
                  >
                    <span>{item.name}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1A1A1A]" />
                    )}
                  </Link>
                );
              })}

              {!authLoading && !admin && (
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1A1A1A] text-[12px] font-medium uppercase tracking-[0.12em] text-white"
                >
                  <User size={16} strokeWidth={1.7} />
                  Login
                </Link>
              )}

              {!authLoading && admin && (
                <div className="mt-4 rounded-xl border border-[#E5E0D8] bg-[#FAF9F7] p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-[#1A1A1A] text-xs font-semibold text-white">
                      {adminInitial}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                        {admin.name}
                      </p>
                      <p className="truncate text-xs text-[#6F6C66]">
                        {admin.email}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 overflow-hidden rounded-lg border border-[#E5E0D8] bg-white">
                    <Link
                      href="/admin/dashboard"
                      onClick={closeMobileMenu}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      className="flex items-center gap-3 px-3.5 py-3 text-sm text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
                    >
                      <LayoutDashboard size={16} strokeWidth={1.7} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      className="flex w-full items-center gap-3 border-t border-[#EFECE6] px-3.5 py-3 text-sm text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED] disabled:opacity-50"
                    >
                      <LogOut size={16} strokeWidth={1.7} />
                      {loggingOut ? "Logging out..." : "Logout"}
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
                className="mt-3 flex h-11 items-center justify-center gap-2 rounded-xl border border-[#D8D2C7] text-[12px] font-medium uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;