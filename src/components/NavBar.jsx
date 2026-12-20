"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  LogIn,
  UserPlus,
  UserCircle,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const NavBar = () => {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Authentication states
  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Profile dropdown
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // WhatsApp
  const whatsappNumber = "923129169799";

  const whatsappMessage = encodeURIComponent(
    "Assalam o Alaikum! I would like to know more about Khaas Fragrance."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Navigation links
  const shopLinks = [
    { name: "All Perfumes", href: "/shop" },
    { name: "Best Sellers", href: "/shop/best-sellers" },
    { name: "New Arrivals", href: "/shop/new-arrivals" },
    { name: "Exclusive Collection", href: "/shop/exclusive" },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Men", href: "/men" },
    { name: "Women", href: "/women" },
    { name: "Unisex", href: "/unisex" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // ======================================
  // CHECK ADMIN AUTHENTICATION
  // ======================================

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok && data.success && data.admin) {
          setAdmin(data.admin);
        } else {
          setAdmin(null);
        }
      } catch (error) {
        console.error("Navbar Authentication Error:", error);
        setAdmin(null);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  // ======================================
  // LOGOUT ADMIN
  // ======================================

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      setAdmin(null);
      setProfileOpen(false);
      setMobileMenuOpen(false);

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Navbar Logout Error:", error);
      alert(error.message || "Unable to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  // ======================================
  // CLOSE MOBILE MENU
  // ======================================

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileShopOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/95 text-neutral-900 backdrop-blur-xl">

      {/* Announcement Bar */}

      <div className="hidden h-7 items-center justify-center border-b border-neutral-100 bg-neutral-50 px-4 text-center sm:flex">
        <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-neutral-500">
          Discover Your Signature Fragrance
        </p>
      </div>

      {/* Main Navbar */}

      <div className="relative mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex items-center justify-center rounded-md p-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 lg:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={21} strokeWidth={1.6} />
          ) : (
            <Menu size={21} strokeWidth={1.6} />
          )}
        </button>

        {/* Brand Logo */}

        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Khaas Fragrance Home"
        >
          <Image
            src="/Khaas%20Fragrances%20Luxury%20Logo.png"
            alt="Khaas Fragrance Luxury Logo"
            width={190}
            height={75}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">

          <Link
            href="/"
            className="group relative py-2 text-[10px] font-semibold tracking-[0.14em] text-neutral-950 transition-colors duration-200 hover:text-neutral-500"
          >
            HOME
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-neutral-900 transition-transform duration-300" />
          </Link>

          {/* Shop Dropdown */}

          <div
            className="relative"
            onMouseEnter={() => setDesktopShopOpen(true)}
            onMouseLeave={() => setDesktopShopOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDesktopShopOpen(!desktopShopOpen)}
              onFocus={() => setDesktopShopOpen(true)}
              className="group flex items-center gap-1.5 py-2 text-[10px] font-medium tracking-[0.14em] text-neutral-700 transition-colors duration-200 hover:text-neutral-950"
              aria-expanded={desktopShopOpen}
            >
              SHOP

              <ChevronDown
                size={13}
                strokeWidth={1.7}
                className={`transition-transform duration-300 ${
                  desktopShopOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute left-0 top-full z-50 w-56 pt-3 transition-all duration-200 ease-out ${
                desktopShopOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible pointer-events-none translate-y-2 opacity-0"
              }`}
              aria-hidden={!desktopShopOpen}
            >
              <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white py-2 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                {shopLinks.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    tabIndex={desktopShopOpen ? 0 : -1}
                    onClick={() => setDesktopShopOpen(false)}
                    className="block px-5 py-3 text-[11px] tracking-wide text-neutral-600 transition-all duration-200 hover:bg-neutral-50 hover:pl-6 hover:text-neutral-950"
                    style={{ transitionDelay: `${index * 20}ms` }}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Other Navigation Links */}

          {navLinks.slice(1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="py-2 text-[10px] font-medium tracking-[0.14em] text-neutral-700 transition-colors duration-200 hover:text-neutral-400"
            >
              {item.name.toUpperCase()}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}

        <div className="flex items-center gap-1.5 sm:gap-3">

          {/* Login and Register */}

          {!authLoading && !admin && (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-1.5 px-2 py-2 text-[10px] font-medium tracking-[0.1em] text-neutral-700 transition-colors duration-200 hover:text-neutral-400 sm:flex"
              >
                <LogIn size={15} strokeWidth={1.6} />
                LOGIN
              </Link>

              <Link
                href="/register"
                className="hidden items-center gap-2 rounded-md bg-neutral-900 px-4 py-2.5 text-[10px] font-medium tracking-[0.12em] text-white transition-all duration-300 hover:bg-neutral-700 sm:flex"
              >
                <UserPlus size={14} strokeWidth={1.7} />
                REGISTER
              </Link>
            </>
          )}

          {/* Profile Icon */}

          {!authLoading && admin && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-md border border-neutral-200 px-2.5 py-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-50"
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >
                <UserCircle size={19} strokeWidth={1.6} />

                <span className="hidden text-xs font-medium sm:inline">
                  {admin.name}
                </span>

                <ChevronDown
                  size={13}
                  strokeWidth={1.6}
                  className={`transition-transform duration-300 ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Profile Dropdown */}

              <div
                className={`absolute right-0 top-full z-50 mt-3 w-56 origin-top-right overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.07)] transition-all duration-200 ${
                  profileOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible pointer-events-none -translate-y-2 opacity-0"
                }`}
                aria-hidden={!profileOpen}
              >
                <div className="border-b border-neutral-100 px-4 py-4">
                  <p className="text-sm font-semibold text-neutral-900">
                    {admin.name}
                  </p>

                  <p className="mt-1 truncate text-xs text-neutral-500">
                    {admin.email}
                  </p>

                  <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                    Administrator
                  </p>
                </div>

                <Link
                  href="/admin/dashboard"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-950"
                >
                  <LayoutDashboard size={16} strokeWidth={1.6} />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-3 border-t border-neutral-100 px-4 py-3 text-sm text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-950 disabled:opacity-50"
                >
                  <LogOut size={16} strokeWidth={1.6} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            </div>
          )}

          {/* Search Button */}

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            className="flex items-center justify-center rounded-md p-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-500"
          >
            {searchOpen ? (
              <X size={19} strokeWidth={1.6} />
            ) : (
              <Search size={19} strokeWidth={1.6} />
            )}
          </button>

          {/* WhatsApp */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Khaas Fragrance on WhatsApp"
            className="flex items-center gap-2 rounded-md border border-neutral-300 px-2.5 py-2 text-neutral-800 transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white sm:px-3.5"
          >
            <MessageCircle size={16} strokeWidth={1.6} />

            <span className="hidden text-[10px] font-medium tracking-[0.1em] sm:inline">
              WHATSAPP
            </span>
          </a>
        </div>
      </div>

      {/* Search Panel */}

      <div
        className={`overflow-hidden border-t border-neutral-100 transition-all duration-300 ease-in-out ${
          searchOpen
            ? "max-h-28 py-5 opacity-100"
            : "max-h-0 border-transparent py-0 opacity-0"
        }`}
        aria-hidden={!searchOpen}
      >
        <form
          action="/shop"
          method="GET"
          className="mx-auto flex max-w-2xl items-center gap-3 border-b border-neutral-300 px-4 pb-3"
        >
          <Search
            size={18}
            strokeWidth={1.6}
            className="shrink-0 text-neutral-400"
          />

          <input
            type="search"
            name="search"
            placeholder="Search your favourite fragrance..."
            tabIndex={searchOpen ? 0 : -1}
            className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />

          <button
            type="submit"
            tabIndex={searchOpen ? 0 : -1}
            className="text-[10px] font-semibold tracking-[0.14em] text-neutral-800 transition-colors duration-200 hover:text-neutral-400"
          >
            SEARCH
          </button>
        </form>
      </div>

      {/* Mobile Navigation */}

      <div
        className={`overflow-y-auto border-t border-neutral-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen
            ? "max-h-[calc(100dvh-4.5rem)] opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="flex flex-col px-5 py-4 sm:px-8">

          {/* Home */}

          <Link
            href="/"
            onClick={closeMobileMenu}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="border-b border-neutral-100 py-4 text-[11px] font-semibold tracking-[0.14em] text-neutral-950"
          >
            HOME
          </Link>

          {/* Mobile Shop */}

          <div className="border-b border-neutral-100">
            <button
              type="button"
              onClick={() => setMobileShopOpen(!mobileShopOpen)}
              className="flex w-full items-center justify-between py-4 text-[11px] font-medium tracking-[0.14em] text-neutral-800"
              aria-expanded={mobileShopOpen}
            >
              SHOP

              <ChevronDown
                size={15}
                strokeWidth={1.6}
                className={`transition-transform duration-300 ${
                  mobileShopOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                mobileShopOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!mobileShopOpen}
            >
              <div className="overflow-hidden">
                <div className="pb-3 pl-4">
                  {shopLinks.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      tabIndex={mobileShopOpen ? 0 : -1}
                      onClick={closeMobileMenu}
                      className="block py-3 text-[11px] text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Other Navigation Links */}

          {navLinks.slice(1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={closeMobileMenu}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="border-b border-neutral-100 py-4 text-[11px] font-medium tracking-[0.14em] text-neutral-800 transition-colors duration-200 hover:text-neutral-400"
            >
              {item.name.toUpperCase()}
            </Link>
          ))}

          {/* Mobile Authentication */}

          {!authLoading && !admin && (
            <>
              <Link
                href="/login"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-5 flex items-center justify-center gap-2 rounded-md border border-neutral-300 py-3 text-[11px] font-medium tracking-[0.12em] text-neutral-800 transition-colors duration-200 hover:bg-neutral-50"
              >
                <LogIn size={15} strokeWidth={1.6} />
                LOGIN
              </Link>

              <Link
                href="/register"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-3 flex items-center justify-center gap-2 rounded-md bg-neutral-900 py-3 text-[11px] font-medium tracking-[0.12em] text-white transition-colors duration-300 hover:bg-neutral-700"
              >
                <UserPlus size={15} strokeWidth={1.6} />
                REGISTER
              </Link>
            </>
          )}

          {/* Mobile Logged-in Profile */}

          {!authLoading && admin && (
            <div className="mt-5 rounded-lg border border-neutral-200 p-4">

              <div className="mb-4 flex items-center gap-3">
                <UserCircle
                  size={27}
                  strokeWidth={1.5}
                  className="shrink-0 text-neutral-500"
                />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-neutral-900">
                    {admin.name}
                  </p>

                  <p className="truncate text-xs text-neutral-500">
                    {admin.email}
                  </p>
                </div>
              </div>

              <Link
                href="/admin/dashboard"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="flex items-center gap-3 border-t border-neutral-100 py-3 text-sm text-neutral-600 transition-colors hover:text-neutral-950"
              >
                <LayoutDashboard size={16} strokeWidth={1.6} />
                Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-3 border-t border-neutral-100 py-3 text-sm text-neutral-600 transition-colors hover:text-neutral-950 disabled:opacity-50"
              >
                <LogOut size={16} strokeWidth={1.6} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          )}

          {/* Mobile WhatsApp */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-md bg-neutral-900 py-3 text-[11px] font-medium tracking-[0.12em] text-white transition-colors duration-300 hover:bg-neutral-700"
          >
            <MessageCircle size={16} strokeWidth={1.6} />
            CHAT ON WHATSAPP
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;