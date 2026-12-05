
import React, { useEffect, useState } from "react";
import {
  CalendarCheck,
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import evnivaLogo from "../../assets/logo/evniva-logo.png";
import AuthDialog from "../../components/auth/AuthDialog";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUser, openAuthDialog } from "../../store/slice/auth.slice";

import { toast } from "sonner";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isAuthenticate, role, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isMobileExperiencesOpen, setIsMobileExperiencesOpen] =
    useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  const closeMobileMenu = (): void => {
    setIsMobileMenuOpen(false);
    setIsMobileExperiencesOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `group relative text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "text-evniva-coral"
        : "text-evniva-cream hover:text-evniva-coral"
    }`;

  const categoryLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `block rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-evniva-coral/10 text-evniva-coral"
        : "text-evniva-cream hover:bg-white/5 hover:text-evniva-coral"
    }`;

  const mobileCategoryLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }): string =>
    `block rounded-xl px-4 py-3 text-sm transition-colors duration-200 ${
      isActive
        ? "text-evniva-coral"
        : "text-evniva-cream hover:text-evniva-coral"
    }`;

  // Logout and redirect to Home
  const logout = async () => {
    if (isLoading) return;

    try {
      await dispatch(logoutUser()).unwrap();

      const messages = {
        admin: "Admin logged out successfully.",
        organizer: "Organizer logged out successfully.",
        user: "User logged out successfully.",
      };

      toast.success(
        messages[role as keyof typeof messages] ||
          "Logged out successfully.",
      );

      setIsProfileOpen(false);
      closeMobileMenu();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to logout. Please try again.",
      );
    }
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" aria-label="EVNIVA Home" onClick={closeMobileMenu}>
          <img src={evnivaLogo} alt="EVNIVA" className="w-32 sm:w-36" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
            <span className="absolute -bottom-2 left-0 h-0.5 w-0 overflow-hidden rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover transition-all duration-300 group-hover:w-full">
              <span className="absolute inset-y-0 -left-5 w-4 rotate-12 bg-white/70 blur-[2px] transition-all duration-500 group-hover:left-[110%]" />
            </span>
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
            <span className="absolute -bottom-2 left-0 h-0.5 w-0 overflow-hidden rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover transition-all duration-300 group-hover:w-full">
              <span className="absolute inset-y-0 -left-5 w-4 rotate-12 bg-white/70 blur-[2px] transition-all duration-500 group-hover:left-[110%]" />
            </span>
          </NavLink>

          {/* Experiences Dropdown */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-evniva-cream transition-colors duration-300 hover:text-evniva-coral"
            >
              Experiences
              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </button>

            <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-56 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#06272A]/95 p-2 shadow-2xl backdrop-blur-xl">
                <NavLink to="/experiences/movies" className={categoryLinkClass}>
                  Movies
                </NavLink>

                <NavLink
                  to="/experiences/activities"
                  className={categoryLinkClass}
                >
                  Activities
                </NavLink>

                <NavLink to="/experiences/plays" className={categoryLinkClass}>
                  Plays &amp; Theatre
                </NavLink>

                <NavLink to="/experiences/events" className={categoryLinkClass}>
                  Live Events
                </NavLink>
              </div>
            </div>
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
            <span className="absolute -bottom-2 left-0 h-0.5 w-0 overflow-hidden rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover transition-all duration-300 group-hover:w-full">
              <span className="absolute inset-y-0 -left-5 w-4 rotate-12 bg-white/70 blur-[2px] transition-all duration-500 group-hover:left-[110%]" />
            </span>
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            onClick={closeMobileMenu}
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-evniva-cream transition-all duration-300 hover:bg-evniva-coral/10 hover:text-evniva-coral"
          >
            <Heart size={20} strokeWidth={1.8} />
          </Link>

          {/* Login Button */}
          {!isAuthenticate && (
            <button
              type="button"
              onClick={() => dispatch(openAuthDialog())}
              className="group relative hidden cursor-pointer overflow-hidden rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_18px_rgba(255,90,54,0.22)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,90,54,0.35)] md:block"
            >
              <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative z-10">Login</span>
            </button>
          )}

          {/* Profile Dropdown */}
          {isAuthenticate && (
            <div className="relative hidden md:block">
              <button
                type="button"
                aria-label="User profile menu"
                aria-expanded={isProfileOpen}
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-evniva-cream transition-all duration-300 hover:border-evniva-coral/50 hover:bg-evniva-coral/10 hover:text-evniva-coral"
              >
                <UserRound size={20} strokeWidth={1.8} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-full z-50 w-64 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#06272A]/95 p-2 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center gap-3 border-b border-white/10 px-3 py-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-evniva-coral/30 bg-evniva-coral/10">
                        <UserRound size={22} className="text-evniva-coral" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-evniva-cream">
                          My Account
                        </p>
                        <p className="mt-1 text-xs text-evniva-cream/50">
                          Manage your account
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1 py-2">
                      <Link
                        to="/account/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className={categoryLinkClass({ isActive: false })}
                      >
                        <span className="flex items-center gap-3">
                          <UserRound size={17} />
                          My Profile
                        </span>
                      </Link>

                      <Link
                        to="/bookings"
                        onClick={() => setIsProfileOpen(false)}
                        className={categoryLinkClass({ isActive: false })}
                      >
                        <span className="flex items-center gap-3">
                          <CalendarCheck size={17} />
                          My Bookings
                        </span>
                      </Link>

                      <Link
                        to="/wishlist"
                        onClick={() => setIsProfileOpen(false)}
                        className={categoryLinkClass({ isActive: false })}
                      >
                        <span className="flex items-center gap-3">
                          <Heart size={17} />
                          Wishlist
                        </span>
                      </Link>
                    </div>

                    <div className="border-t border-white/10 pt-2">
                      <button
                        type="button"
                        onClick={logout}
                        disabled={isLoading}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-evniva-coral transition-colors hover:bg-evniva-coral/10 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <LogOut size={17} />
                        {isLoading ? "Logging out..." : "Logout"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Open menu"
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(true)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-evniva-cream transition-all duration-300 hover:bg-evniva-coral/10 hover:text-evniva-coral md:hidden"
          >
            <Menu size={24} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] md:hidden ${
          isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu overlay"
          tabIndex={isMobileMenuOpen ? 0 : -1}
          onClick={closeMobileMenu}
          className={`absolute inset-0 h-full w-full cursor-pointer bg-black/60 transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
          className={`absolute right-0 top-0 flex h-dvh w-[85%] max-w-[380px] flex-col border-l border-white/10 bg-[#06272A] shadow-2xl transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
            <Link to="/" onClick={closeMobileMenu}>
              <img src={evnivaLogo} alt="EVNIVA" className="w-32" />
            </Link>

            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMobileMenu}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-evniva-cream transition-colors hover:bg-white/10 hover:text-evniva-coral"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6">
            <div className="flex flex-col gap-2">
              <NavLink
                to="/"
                end
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                <span className="block rounded-xl px-4 py-3">Home</span>
              </NavLink>

              <NavLink
                to="/about"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                <span className="block rounded-xl px-4 py-3">About</span>
              </NavLink>

              <button
                type="button"
                aria-expanded={isMobileExperiencesOpen}
                onClick={() =>
                  setIsMobileExperiencesOpen(!isMobileExperiencesOpen)
                }
                className="flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-evniva-cream transition-colors hover:text-evniva-coral"
              >
                Experiences
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    isMobileExperiencesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMobileExperiencesOpen && (
                <div className="ml-4 border-l border-white/10 pl-3">
                  <NavLink
                    to="/experiences/movies"
                    onClick={closeMobileMenu}
                    className={mobileCategoryLinkClass}
                  >
                    Movies
                  </NavLink>

                  <NavLink
                    to="/experiences/activities"
                    onClick={closeMobileMenu}
                    className={mobileCategoryLinkClass}
                  >
                    Activities
                  </NavLink>

                  <NavLink
                    to="/experiences/plays"
                    onClick={closeMobileMenu}
                    className={mobileCategoryLinkClass}
                  >
                    Plays &amp; Theatre
                  </NavLink>

                  <NavLink
                    to="/experiences/events"
                    onClick={closeMobileMenu}
                    className={mobileCategoryLinkClass}
                  >
                    Live Events
                  </NavLink>
                </div>
              )}

              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                <span className="block rounded-xl px-4 py-3">Contact</span>
              </NavLink>

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-evniva-cream transition-colors hover:text-evniva-coral"
              >
                <Heart size={18} />
                Wishlist
              </Link>
            </div>
          </nav>

          <div className="shrink-0 border-t border-white/10 p-5">
            {isAuthenticate ? (
              <button
                type="button"
                onClick={logout}
                disabled={isLoading}
                className="block w-full cursor-pointer rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover px-6 py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Logging out..." : "Logout"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  dispatch(openAuthDialog());
                }}
                className="block w-full cursor-pointer rounded-full bg-linear-to-r from-evniva-coral to-evniva-coral-hover px-6 py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:opacity-90"
              >
                Login
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Authentication Dialog */}
      <AuthDialog />
    </header>
  );
};

export default Header;
