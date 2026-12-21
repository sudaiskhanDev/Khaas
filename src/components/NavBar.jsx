
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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

  // ======================================
  // STATES
  // ======================================

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // ======================================
  // WHATSAPP
  // ======================================

  const whatsappNumber = "923129169799";

  const whatsappMessage = encodeURIComponent(
    "Assalam o Alaikum! I would like to know more about Khaas Fragrance."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // ======================================
  // NAVIGATION LINKS
  // ======================================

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
  // CLOSE MENUS
  // ======================================

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileShopOpen(false);
  };

  const closeAllMenus = () => {
    setDesktopShopOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  };

  // ======================================
  // UI
  // ======================================

  return (
    <>
      <header className="kf-header sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/95 text-neutral-900 backdrop-blur-xl">

        {/* ======================================
            ANNOUNCEMENT BAR
        ====================================== */}

        <div className="kf-announcement hidden h-7 items-center justify-center border-b border-neutral-100 bg-neutral-50 px-4 text-center sm:flex">
          <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-neutral-500">
            Discover Your Signature Fragrance
          </p>
        </div>

        {/* ======================================
            MAIN NAVBAR
        ====================================== */}

        <div className="relative mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setSearchOpen(false);
              setProfileOpen(false);
            }}
            className="kf-icon-button flex items-center justify-center rounded-md p-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span className="kf-menu-icon">
              {mobileMenuOpen ? (
                <X size={21} strokeWidth={1.6} />
              ) : (
                <Menu size={21} strokeWidth={1.6} />
              )}
            </span>
          </button>

          {/* ======================================
              ANIMATED TYPOGRAPHY LOGO
          ====================================== */}

          <Link
            href="/"
            className="kf-brand group flex shrink-0 flex-col items-center justify-center"
            aria-label="Khaas Fragrance Home"
          >
            <span className="kf-brand-title font-serif text-[25px] font-bold leading-none tracking-[0.14em] text-neutral-950 sm:text-[28px]">
              KHAAS
            </span>

            <span className="kf-brand-subtitle mt-1.5 text-[8px] font-medium leading-none tracking-[0.42em] text-neutral-500 sm:text-[9px]">
              FRAGRANCE
            </span>

            <span className="kf-brand-line mt-1.5 h-px w-9 bg-neutral-400 transition-colors duration-300 group-hover:bg-neutral-950" />
          </Link>

          {/* ======================================
              DESKTOP NAVIGATION
          ====================================== */}

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">

            {/* Home */}

            <Link
              href="/"
              className="kf-nav-link kf-nav-active"
            >
              HOME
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
                className={`kf-nav-link flex items-center gap-1.5 ${
                  desktopShopOpen ? "kf-nav-selected" : ""
                }`}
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

              {/* Dropdown */}

              <div
                className={`kf-dropdown absolute left-0 top-full z-50 w-60 pt-3 ${
                  desktopShopOpen ? "kf-dropdown-open" : ""
                }`}
                aria-hidden={!desktopShopOpen}
              >
                <div className="overflow-hidden rounded-md border border-neutral-200 bg-white py-2 shadow-[0_14px_35px_rgba(0,0,0,0.07)]">

                  <div className="border-b border-neutral-100 px-5 py-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                      Explore Collections
                    </p>
                  </div>

                  {shopLinks.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      tabIndex={desktopShopOpen ? 0 : -1}
                      onClick={() => setDesktopShopOpen(false)}
                      className={`kf-dropdown-item block px-5 py-3 text-[11px] tracking-wide text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-950 ${
                        desktopShopOpen ? "kf-dropdown-item-visible" : ""
                      }`}
                      style={{
                        transitionDelay: `${index * 45}ms`,
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}

                </div>
              </div>
            </div>

            {/* Other Navigation Links */}

            {navLinks.slice(1).map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="kf-nav-link"
                style={{
                  animationDelay: `${(index + 1) * 70}ms`,
                }}
              >
                {item.name.toUpperCase()}
              </Link>
            ))}

          </nav>

          {/* ======================================
              RIGHT SIDE ACTIONS
          ====================================== */}

          <div className="flex items-center gap-1.5 sm:gap-3">

            {/* LOGIN AND REGISTER */}

            {!authLoading && !admin && (
              <>
                <Link
                  href="/login"
                  className="kf-auth-link hidden items-center gap-1.5 px-2 py-2 text-[10px] font-medium tracking-[0.1em] text-neutral-700 transition-colors duration-200 hover:text-neutral-400 sm:flex"
                >
                  <LogIn size={15} strokeWidth={1.6} />
                  LOGIN
                </Link>

                <Link
                  href="/register"
                  className="kf-register-button hidden items-center gap-2 rounded-sm bg-neutral-900 px-4 py-2.5 text-[10px] font-medium tracking-[0.12em] text-white transition-all duration-300 hover:bg-neutral-700 sm:flex"
                >
                  <UserPlus size={14} strokeWidth={1.7} />
                  REGISTER
                </Link>
              </>
            )}

            {/* PROFILE */}

            {!authLoading && admin && (
              <div className="relative">

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(!profileOpen);
                    setSearchOpen(false);
                  }}
                  className="kf-profile-button flex items-center gap-2 rounded-sm border border-neutral-200 px-2.5 py-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-50"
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

                {/* PROFILE DROPDOWN */}

                <div
                  className={`kf-profile-dropdown absolute right-0 top-full z-50 mt-3 w-60 origin-top-right overflow-hidden rounded-md border border-neutral-200 bg-white shadow-[0_12px_35px_rgba(0,0,0,0.07)] ${
                    profileOpen ? "kf-profile-open" : ""
                  }`}
                  aria-hidden={!profileOpen}
                >

                  <div className="border-b border-neutral-100 px-4 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                        <UserCircle
                          size={22}
                          strokeWidth={1.5}
                          className="text-neutral-600"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-neutral-900">
                          {admin.name}
                        </p>

                        <p className="mt-1 truncate text-xs text-neutral-500">
                          {admin.email}
                        </p>
                      </div>

                    </div>

                    <p className="mt-4 text-[9px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                      Administrator Account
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

            {/* SEARCH BUTTON */}

            <button
              type="button"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setProfileOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              className="kf-icon-button flex items-center justify-center rounded-sm p-2 text-neutral-800 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-500"
            >
              <span className="kf-search-icon">
                {searchOpen ? (
                  <X size={19} strokeWidth={1.6} />
                ) : (
                  <Search size={19} strokeWidth={1.6} />
                )}
              </span>
            </button>

            {/* WHATSAPP */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Khaas Fragrance on WhatsApp"
              className="kf-whatsapp group flex items-center gap-2 rounded-sm border border-neutral-300 px-2.5 py-2 text-neutral-800 transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white sm:px-3.5"
            >
              <MessageCircle
                size={16}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:rotate-[-10deg]"
              />

              <span className="hidden text-[10px] font-medium tracking-[0.1em] sm:inline">
                WHATSAPP
              </span>
            </a>

          </div>
        </div>

        {/* ======================================
            SEARCH PANEL
        ====================================== */}

        <div
          className={`kf-search-panel ${
            searchOpen ? "kf-search-panel-open" : ""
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

        {/* ======================================
            MOBILE NAVIGATION
        ====================================== */}

        <div
          className={`kf-mobile-panel lg:hidden ${
            mobileMenuOpen ? "kf-mobile-panel-open" : ""
          }`}
          aria-hidden={!mobileMenuOpen}
        >
          <nav className="flex flex-col bg-white px-5 py-4 sm:px-8">

            {/* Home */}

            <Link
              href="/"
              onClick={closeMobileMenu}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className={`kf-mobile-link border-b border-neutral-100 py-4 text-[11px] font-semibold tracking-[0.14em] text-neutral-950 ${
                mobileMenuOpen ? "kf-mobile-link-visible" : ""
              }`}
              style={{ animationDelay: "50ms" }}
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
                className={`kf-mobile-submenu ${
                  mobileShopOpen ? "kf-mobile-submenu-open" : ""
                }`}
                aria-hidden={!mobileShopOpen}
              >
                <div className="overflow-hidden pb-3 pl-4">

                  {shopLinks.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      tabIndex={mobileShopOpen ? 0 : -1}
                      onClick={closeMobileMenu}
                      className="kf-mobile-submenu-item block py-3 text-[11px] text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
                      style={{
                        transitionDelay: `${index * 40}ms`,
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}

                </div>
              </div>
            </div>

            {/* Other Navigation Links */}

            {navLinks.slice(1).map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={`kf-mobile-link border-b border-neutral-100 py-4 text-[11px] font-medium tracking-[0.14em] text-neutral-800 ${
                  mobileMenuOpen ? "kf-mobile-link-visible" : ""
                }`}
                style={{
                  animationDelay: `${(index + 2) * 55}ms`,
                }}
              >
                {item.name.toUpperCase()}
              </Link>
            ))}

            {/* Mobile Authentication */}

            {!authLoading && !admin && (
              <div
                className={`kf-mobile-actions ${
                  mobileMenuOpen ? "kf-mobile-actions-visible" : ""
                }`}
              >
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="mt-5 flex items-center justify-center gap-2 rounded-sm border border-neutral-300 py-3 text-[11px] font-medium tracking-[0.12em] text-neutral-800 transition-colors duration-200 hover:bg-neutral-50"
                >
                  <LogIn size={15} strokeWidth={1.6} />
                  LOGIN
                </Link>

                <Link
                  href="/register"
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="mt-3 flex items-center justify-center gap-2 rounded-sm bg-neutral-900 py-3 text-[11px] font-medium tracking-[0.12em] text-white transition-colors duration-300 hover:bg-neutral-700"
                >
                  <UserPlus size={15} strokeWidth={1.6} />
                  REGISTER
                </Link>
              </div>
            )}

            {/* Mobile Logged-in Profile */}

            {!authLoading && admin && (
              <div className="kf-mobile-profile mt-5 rounded-md border border-neutral-200 p-4">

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
              className="kf-mobile-whatsapp mt-5 flex items-center justify-center gap-2 rounded-sm bg-neutral-900 py-3 text-[11px] font-medium tracking-[0.12em] text-white transition-all duration-300 hover:bg-neutral-700"
            >
              <MessageCircle size={16} strokeWidth={1.6} />
              CHAT ON WHATSAPP
            </a>

          </nav>
        </div>

      </header>

      {/* ======================================
          NATIVE CSS ANIMATIONS
          No third-party animation library
      ====================================== */}

      <style jsx>{`

        /* Header Entrance */

        @keyframes kfHeaderEnter {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .kf-header {
          animation: kfHeaderEnter 650ms ease-out both;
        }

        /* Brand Wordmark */

        @keyframes kfBrandReveal {
          from {
            opacity: 0;
            transform: translateY(10px);
            letter-spacing: 0.22em;
          }

          to {
            opacity: 1;
            transform: translateY(0);
            letter-spacing: 0.14em;
          }
        }

        @keyframes kfSubtitleReveal {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes kfLineReveal {
          from {
            opacity: 0;
            width: 0;
          }

          to {
            opacity: 1;
            width: 36px;
          }
        }

        .kf-brand-title {
          animation: kfBrandReveal 850ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        .kf-brand-subtitle {
          animation: kfSubtitleReveal 700ms ease-out 180ms both;
        }

        .kf-brand-line {
          animation: kfLineReveal 650ms ease-out 320ms both;
        }

        /* Desktop Navigation */

        .kf-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding-top: 10px;
          padding-bottom: 10px;
          color: #525252;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.14em;
          transition: color 250ms ease;
        }

        .kf-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 3px;
          width: 100%;
          height: 1px;
          background: #171717;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 350ms cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .kf-nav-link:hover {
          color: #171717;
        }

        .kf-nav-link:hover::after,
        .kf-nav-selected::after,
        .kf-nav-active::after {
          transform: scaleX(1);
        }

        .kf-nav-active {
          color: #171717;
          font-weight: 600;
        }

        /* Dropdown Animation */

        .kf-dropdown {
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transform: translateY(12px);
          transition:
            opacity 250ms ease,
            transform 300ms cubic-bezier(0.2, 0.7, 0.2, 1),
            visibility 300ms;
        }

        .kf-dropdown-open {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }

        .kf-dropdown-item {
          opacity: 0;
          transform: translateX(-7px);
        }

        .kf-dropdown-item-visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* Profile Dropdown */

        .kf-profile-dropdown {
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transform: translateY(10px) scale(0.97);
          transition:
            opacity 220ms ease,
            transform 280ms cubic-bezier(0.2, 0.7, 0.2, 1),
            visibility 280ms;
        }

        .kf-profile-open {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0) scale(1);
        }

        /* Search Panel */

        .kf-search-panel {
          max-height: 0;
          overflow: hidden;
          padding-top: 0;
          padding-bottom: 0;
          border-top: 1px solid transparent;
          opacity: 0;
          transform: translateY(-7px);
          transition:
            max-height 350ms ease,
            opacity 250ms ease,
            transform 350ms ease,
            padding 350ms ease;
        }

        .kf-search-panel-open {
          max-height: 100px;
          padding-top: 18px;
          padding-bottom: 18px;
          border-color: #f5f5f5;
          opacity: 1;
          transform: translateY(0);
        }

        /* Icon Interactions */

        .kf-icon-button svg {
          transition:
            transform 250ms ease,
            color 250ms ease;
        }

        .kf-icon-button:hover svg {
          transform: scale(1.08);
        }

        .kf-menu-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          animation: kfIconReveal 220ms ease both;
        }

        .kf-search-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          animation: kfIconReveal 220ms ease both;
        }

        @keyframes kfIconReveal {
          from {
            opacity: 0;
            transform: scale(0.75);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Register Button */

        .kf-register-button {
          position: relative;
          overflow: hidden;
        }

        .kf-register-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent,
            rgba(255, 255, 255, 0.15),
            transparent
          );
          transition: left 550ms ease;
        }

        .kf-register-button:hover::before {
          left: 140%;
        }

        /* Mobile Panel */

        .kf-mobile-panel {
          max-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          opacity: 0;
          transform: translateY(-10px);
          border-top: 1px solid transparent;
          transition:
            max-height 450ms cubic-bezier(0.2, 0.7, 0.2, 1),
            opacity 300ms ease,
            transform 350ms ease,
            border-color 300ms ease;
        }

        .kf-mobile-panel-open {
          max-height: calc(100dvh - 7rem);
          opacity: 1;
          transform: translateY(0);
          border-color: #f5f5f5;
        }

        .kf-mobile-link {
          opacity: 0;
          transform: translateY(8px);
        }

        .kf-mobile-link-visible {
          animation: kfMobileItemReveal 350ms ease forwards;
        }

        @keyframes kfMobileItemReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Mobile Shop Submenu */

        .kf-mobile-submenu {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition:
            grid-template-rows 350ms cubic-bezier(0.2, 0.7, 0.2, 1),
            opacity 250ms ease;
        }

        .kf-mobile-submenu-open {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .kf-mobile-submenu-item {
          transform: translateX(-6px);
          opacity: 0.7;
          transition:
            transform 250ms ease,
            opacity 250ms ease,
            color 250ms ease;
        }

        .kf-mobile-submenu-item:hover {
          transform: translateX(3px);
          opacity: 1;
        }

        /* Mobile Actions */

        .kf-mobile-actions {
          opacity: 0;
          transform: translateY(8px);
        }

        .kf-mobile-actions-visible {
          animation: kfMobileItemReveal 400ms ease 350ms forwards;
        }

        .kf-mobile-profile {
          animation: kfMobileItemReveal 350ms ease both;
        }

        .kf-mobile-whatsapp {
          transition:
            background 250ms ease,
            transform 250ms ease;
        }

        .kf-mobile-whatsapp:hover {
          transform: translateY(-2px);
        }

        /* Accessibility: Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .kf-header,
          .kf-brand-title,
          .kf-brand-subtitle,
          .kf-brand-line,
          .kf-dropdown-item,
          .kf-mobile-link,
          .kf-mobile-actions,
          .kf-mobile-profile,
          .kf-menu-icon,
          .kf-search-icon {
            animation: none !important;
            opacity: 1;
            transform: none;
          }

          .kf-brand-line {
            width: 36px;
          }

          .kf-dropdown,
          .kf-profile-dropdown,
          .kf-mobile-panel,
          .kf-search-panel,
          .kf-nav-link::after,
          .kf-mobile-submenu,
          .kf-mobile-submenu-item,
          .kf-icon-button svg,
          .kf-register-button::before {
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>
    </>
  );
};

export default NavBar;
