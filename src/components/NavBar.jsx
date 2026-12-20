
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
  Sparkles,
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
  const whatsappNumber = "923XXXXXXXXX";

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
    <header className="kf-nav-enter sticky top-0 z-50 w-full bg-[#F8F5EF] text-[#29251F] shadow-[0_4px_25px_rgba(50,40,25,0.07)]">

      {/* Announcement Bar */}

      <div className="kf-announcement hidden h-8 items-center justify-center bg-[#B8955B] px-4 text-center text-[10px] font-medium tracking-[0.2em] text-white sm:flex">
        <Sparkles size={12} className="kf-sparkle mr-2" />
        DISCOVER YOUR SIGNATURE FRAGRANCE
        <Sparkles size={12} className="kf-sparkle ml-2" />
      </div>

      {/* Main Navbar */}

      <div className="relative mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="kf-icon-button flex items-center justify-center rounded-full p-2 text-[#29251F] transition hover:bg-[#B8955B]/10 lg:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={23} className="kf-icon-pop" />
          ) : (
            <Menu size={23} className="kf-icon-pop" />
          )}
        </button>

        {/* Brand Logo */}

        <Link
          href="/"
          className="kf-brand-logo flex items-center"
          aria-label="Khaas Fragrance Home"
        >
          <Image
            src="/Khaas%20Fragrances%20Luxury%20Logo.png"
            alt="Khaas Fragrance Luxury Logo"
            width={190}
            height={75}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">

          <Link href="/" className="kf-nav-link text-[#B8955B]">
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
              className="kf-nav-link flex items-center gap-1.5 text-[#29251F]"
              aria-expanded={desktopShopOpen}
            >
              SHOP
              <ChevronDown
                size={14}
                className={`kf-chevron ${
                  desktopShopOpen ? "kf-chevron-open" : ""
                }`}
              />
            </button>

            <div className="absolute left-0 top-full w-60 pt-4">
              <div
                className={`kf-dropdown border border-[#B8955B]/25 bg-[#FFFDFA] py-3 shadow-[0_12px_35px_rgba(50,40,25,0.12)] ${
                  desktopShopOpen ? "kf-dropdown-open" : ""
                }`}
                aria-hidden={!desktopShopOpen}
              >
                {shopLinks.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    tabIndex={desktopShopOpen ? 0 : -1}
                    onClick={() => setDesktopShopOpen(false)}
                    className="kf-dropdown-link block px-5 py-3 text-[11px] tracking-[0.12em] text-[#51483C]"
                    style={{ transitionDelay: `${index * 25}ms` }}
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
              className="kf-nav-link text-[#29251F]"
            >
              {item.name.toUpperCase()}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}

        <div className="flex items-center gap-2 sm:gap-4">

          {/* Login and Register - Only when logged out */}

          {!authLoading && !admin && (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] text-[#94723D] transition hover:text-[#29251F] sm:flex"
              >
                <LogIn size={16} />
                LOGIN
              </Link>

              <Link
                href="/register"
                className="hidden items-center gap-1.5 rounded-full bg-[#B8955B] px-3 py-2 text-[10px] font-semibold tracking-[0.1em] text-white transition hover:bg-[#94723D] sm:flex"
              >
                <UserPlus size={15} />
                REGISTER
              </Link>
            </>
          )}

          {/* Profile Icon - Only when logged in */}

          {!authLoading && admin && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-[#B8955B]/40 p-2 text-[#94723D] transition hover:bg-[#B8955B]/10"
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >
                <UserCircle size={23} />

                <span className="hidden text-xs font-semibold sm:inline">
                  {admin.name}
                </span>

                <ChevronDown
                  size={14}
                  className={`kf-chevron ${
                    profileOpen ? "kf-chevron-open" : ""
                  }`}
                />
              </button>

              {/* Profile Dropdown */}

              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-[#B8955B]/25 bg-[#FFFDFA] shadow-[0_12px_35px_rgba(50,40,25,0.15)]">

                  <div className="border-b border-[#B8955B]/15 px-4 py-4">
                    <p className="text-sm font-semibold text-[#29251F]">
                      {admin.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-[#8B8175]">
                      {admin.email}
                    </p>

                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#B8955B]">
                      Administrator
                    </p>
                  </div>

                  <Link
                    href="/admin/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-[#51483C] transition hover:bg-[#B8955B]/10"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 border-t border-[#B8955B]/15 px-4 py-3 text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>

                </div>
              )}
            </div>
          )}

          {/* Search */}

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            className="kf-icon-button rounded-full p-2 text-[#29251F] hover:bg-[#B8955B]/10 hover:text-[#B8955B]"
          >
            {searchOpen ? (
              <X size={19} className="kf-icon-pop" />
            ) : (
              <Search size={19} className="kf-icon-pop" />
            )}
          </button>

          {/* WhatsApp */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Khaas Fragrance on WhatsApp"
            className="kf-whatsapp flex items-center gap-2 rounded-full border border-[#B8955B] px-3 py-2 text-[10px] font-semibold tracking-[0.1em] text-[#94723D] sm:px-4 sm:text-[11px]"
          >
            <MessageCircle size={16} />
            <span className="hidden sm:inline">WHATSAPP</span>
          </a>
        </div>
      </div>

      {/* Search Panel */}

      <div
        className={`kf-search-panel ${
          searchOpen ? "kf-search-panel-open" : ""
        }`}
        aria-hidden={!searchOpen}
      >
        <form
          action="/shop"
          method="GET"
          className="mx-auto flex max-w-2xl items-center gap-3 border-b border-[#B8955B]/50 pb-3"
        >
          <Search size={19} className="shrink-0 text-[#B8955B]" />

          <input
            type="search"
            name="search"
            placeholder="Search your favourite fragrance..."
            tabIndex={searchOpen ? 0 : -1}
            className="w-full bg-transparent text-sm text-[#29251F] outline-none placeholder:text-[#9A9184]"
          />

          <button
            type="submit"
            tabIndex={searchOpen ? 0 : -1}
            className="text-xs font-semibold tracking-widest text-[#94723D] hover:text-[#29251F]"
          >
            SEARCH
          </button>
        </form>
      </div>

      {/* Mobile Navigation */}

      <div
        className={`kf-mobile-panel lg:hidden ${
          mobileMenuOpen ? "kf-mobile-panel-open" : ""
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="flex flex-col border-t border-[#B8955B]/15 bg-[#FFFDFA] px-5 py-5">

          <Link
            href="/"
            onClick={closeMobileMenu}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="kf-mobile-item border-b border-[#B8955B]/15 py-4 text-xs font-medium tracking-[0.16em] text-[#B8955B]"
          >
            HOME
          </Link>

          {/* Mobile Shop */}

          <div className="kf-mobile-item border-b border-[#B8955B]/15">
            <button
              type="button"
              onClick={() => setMobileShopOpen(!mobileShopOpen)}
              className="flex w-full items-center justify-between py-4 text-xs font-medium tracking-[0.16em] text-[#29251F]"
              aria-expanded={mobileShopOpen}
            >
              SHOP

              <ChevronDown
                size={16}
                className={`kf-chevron ${
                  mobileShopOpen ? "kf-chevron-open" : ""
                }`}
              />
            </button>

            <div
              className={`kf-mobile-submenu ${
                mobileShopOpen ? "kf-mobile-submenu-open" : ""
              }`}
              aria-hidden={!mobileShopOpen}
            >
              <div className="pb-3 pl-4">
                {shopLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    tabIndex={mobileShopOpen ? 0 : -1}
                    onClick={closeMobileMenu}
                    className="block py-3 text-[11px] tracking-wider text-[#766B5E] transition-all duration-300 hover:translate-x-1 hover:text-[#B8955B]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Other Links */}

          {navLinks.slice(1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={closeMobileMenu}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="kf-mobile-item border-b border-[#B8955B]/15 py-4 text-xs font-medium tracking-[0.16em] text-[#29251F] transition-colors hover:text-[#B8955B]"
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
                className="mt-5 flex items-center justify-center gap-2 rounded-full border border-[#B8955B] py-3 text-xs font-semibold tracking-widest text-[#94723D] transition hover:bg-[#B8955B]/10"
              >
                <LogIn size={16} />
                LOGIN
              </Link>

              <Link
                href="/register"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#B8955B] py-3 text-xs font-semibold tracking-widest text-white transition hover:bg-[#94723D]"
              >
                <UserPlus size={16} />
                REGISTER
              </Link>
            </>
          )}

          {/* Mobile Logged-in Profile */}

          {!authLoading && admin && (
            <div className="mt-5 rounded-xl border border-[#B8955B]/25 bg-[#F8F5EF] p-4">

              <div className="mb-4 flex items-center gap-3">
                <UserCircle size={28} className="text-[#B8955B]" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#29251F]">
                    {admin.name}
                  </p>

                  <p className="truncate text-xs text-[#8B8175]">
                    {admin.email}
                  </p>
                </div>
              </div>

              <Link
                href="/admin/dashboard"
                onClick={closeMobileMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="flex items-center gap-3 border-t border-[#B8955B]/15 py-3 text-sm text-[#51483C]"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-3 border-t border-[#B8955B]/15 py-3 text-sm text-red-600 disabled:opacity-50"
              >
                <LogOut size={17} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>

            </div>
          )}

          {/* Mobile WhatsApp */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="kf-mobile-cta mt-5 flex items-center justify-center gap-2 rounded-full bg-[#B8955B] py-3 text-xs font-semibold tracking-widest text-white"
          >
            <MessageCircle size={17} />
            CHAT ON WHATSAPP
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
