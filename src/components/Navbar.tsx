import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiUser } from "react-icons/fi";
import Container from "./Container";
import { motion, AnimatePresence } from "framer-motion";
import CartIcon from "./cart/CartIcon";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, logout } = useAuth();

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-indigo-600 font-semibold"
      : "text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition";

  const closeMobile = () => setMobileOpen(false);

  // close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border-b border-white/20 dark:border-gray-800 shadow-sm">
      <Container>
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-bold tracking-tight hover:opacity-80 transition"
          >
            Fashion - Luxary
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkStyle}>
              Home
            </NavLink>

            <NavLink to="/products" className={navLinkStyle}>
              Products
            </NavLink>

            <NavLink to="/orders" className={navLinkStyle}>
              Orders
            </NavLink>

            <NavLink to="/wishlist" className={navLinkStyle}>
              Wishlist
            </NavLink>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4 relative">
            <ThemeToggle />
            <CartIcon />

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center w-9 h-9"
                aria-label="Profile menu"
              >
                {user ? (
                  <span className="font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <FiUser size={20} />
                )}
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-lg border dark:border-gray-800 overflow-hidden"
                  >
                    {user ? (
                      <>
                        <Link
                          to="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          Profile
                        </Link>

                        <Link
                          to="/orders"
                          onClick={() => setProfileOpen(false)}
                          className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          Order History
                        </Link>

                        <Link
                          to="/wishlist"
                          onClick={() => setProfileOpen(false)}
                          className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          Wishlist
                        </Link>

                        <button
                          onClick={() => {
                            logout();
                            setProfileOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/login"
                        onClick={() => setProfileOpen(false)}
                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        Login
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800"
          >
            <Container>
              <div className="py-4 flex flex-col gap-4">

                <NavLink to="/" onClick={closeMobile} className={navLinkStyle}>
                  Home
                </NavLink>

                <NavLink to="/products" onClick={closeMobile} className={navLinkStyle}>
                  Products
                </NavLink>

                <NavLink to="/orders" onClick={closeMobile} className={navLinkStyle}>
                  Orders
                </NavLink>

                <NavLink to="/wishlist" onClick={closeMobile} className={navLinkStyle}>
                  Wishlist
                </NavLink>

                {!user ? (
                  <Link to="/login" onClick={closeMobile}>
                    Login
                  </Link>
                ) : (
                  <Link to="/profile" onClick={closeMobile}>
                    Profile
                  </Link>
                )}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
