import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  // Check login
  useEffect(() => {
  const checkAuth = () => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    setIsLoggedIn(!!token);
    setRole(storedRole);   // ⭐ THIS LINE WAS MISSING
  };

  checkAuth();

  window.addEventListener("authChange", checkAuth);

  return () => window.removeEventListener("authChange", checkAuth);
}, []);

  // Close dropdown outside click
  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("authChange"));
    setProfileOpen(false);
    navigate("/");
  };

  return (
 <header className="fixed top-0 left-0 w-full bg-white/40 backdrop-blur-md z-50">

    {/* TOP STRIP */}
    <div className="text-xs uppercase tracking-widest border-b border-white/10">
      <div className="max-w-7xl mx-auto px-8 py-3 flex justify-between">

        <div className="space-x-6">
          <span className="opacity-80 hover:opacity-100 cursor-pointer">
            Private Residences
          </span>
          <span className="opacity-60 hover:opacity-100 cursor-pointer">
            Commercial Projects
          </span>
        </div>

        <div className="space-x-8 opacity-70">
          <span className="hover:opacity-100 cursor-pointer">Studio Locator</span>
          <span className="hover:opacity-100 cursor-pointer">Consultation</span>
          <span className="hover:opacity-100 cursor-pointer">Support</span>
        </div>

      </div>
    </div>

    {/* MAIN NAV */}
    <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

      <Link
        to="/"
        className="text-2xl tracking-[6px] font-light uppercase"
        style={{ fontFamily: "Playfair Display, serif" }}
      >
        INTERIO
      </Link>

      <div className="hidden md:flex gap-12 text-sm uppercase tracking-[3px] font-light">

        <Link to="/" className="hover:opacity-70 transition">
          Collections
        </Link>

        <Link to="/productList" className="hover:opacity-70 transition">
          Living
        </Link>

        <Link to="/productList" className="hover:opacity-70 transition">
          Dining
        </Link>

        <Link to="/productList" className="hover:opacity-70 transition">
          Bedrooms
        </Link>

        <Link to="/productList" className="hover:opacity-70 transition">
          Bespoke
        </Link>

        {/* ⭐ ADD THIS */}
  {role === "ROLE_ADMIN" && (
    <Link
      to="/product"
      className="hover:opacity-70 transition text-blue-600 font-semibold"
    >
      Add Products
    </Link>
     )}

      </div>

      {/* Icons */}
      <div className="flex items-center gap-8 text-lg">

        <FiSearch
          className="cursor-pointer opacity-80 hover:opacity-100 transition"
          onClick={() => navigate("/productList")}
        />

        <div ref={dropdownRef} className="relative">
          <FiUser
            className="cursor-pointer opacity-80 hover:opacity-100 transition"
            onClick={() => setProfileOpen(!profileOpen)}
          />

          {profileOpen && (
            <div className="absolute right-0 mt-4 w-44 bg-white text-black rounded-md shadow-xl p-4 text-sm z-50">

              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setProfileOpen(false)}
                    className="block py-2 hover:text-gray-600"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setProfileOpen(false)}
                    className="block py-2 hover:text-gray-600"
                  >
                    Create Account
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 hover:text-gray-600"
                >
                  Logout
                </button>
              )}

            </div>
          )}
        </div>

        <FiShoppingCart
          className="cursor-pointer opacity-80 hover:opacity-100 transition"
          onClick={() => navigate("/cart")}
        />

      </div>

    </div>

  </header>
);
}