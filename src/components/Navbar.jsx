import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken } = useStoreContext();

  const path = useLocation().pathname;

  const [navbarOpen, setNavbarOpen] = useState(false);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  return (
    <div className="w-full bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 h-[62px] flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-white text-2xl font-bold tracking-wide"
        >
          Linklytics
        </Link>

        {/* Navbar Links */}
        <ul
          className={`flex sm:gap-10 gap-4 sm:items-center sm:mt-1 sm:pt-0 pt-3
          text-slate-800 sm:static absolute left-0 top-[62px]
          sm:shadow-none shadow-md
          ${
            navbarOpen
              ? "h-fit sm:pb-0 pb-5"
              : "h-0 overflow-hidden"
          }
          transition-all duration-100
          sm:h-fit
          bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900
          sm:w-fit w-full
          sm:flex-row flex-col
          px-4 sm:px-0`}
        >

          {/* Home */}
          <Link
            className={`${
              path === "/"
                ? "text-white font-semibold"
                : "text-gray-300"
            } hover:text-white transition-all duration-150`}
            to="/"
            onClick={() => setNavbarOpen(false)}
          >
            Home
          </Link>

          {/* About */}
          <Link
            className={`${
              path === "/about"
                ? "text-white font-semibold"
                : "text-gray-300"
            } hover:text-white transition-all duration-150`}
            to="/about"
            onClick={() => setNavbarOpen(false)}
          >
            About
          </Link>

          {/* Dashboard */}
          {token && (
            <Link
              className={`${
                path === "/dashboard"
                  ? "text-white font-semibold"
                  : "text-gray-300"
              } hover:text-white transition-all duration-150`}
              to="/dashboard"
              onClick={() => setNavbarOpen(false)}
            >
              Dashboard
            </Link>
          )}

          {/* Sign Up */}
          {!token && (
            <Link
              className={`${
                path === "/register"
                  ? "text-white font-semibold"
                  : "text-gray-300"
              } hover:text-white transition-all duration-150`}
              to="/register"
              onClick={() => setNavbarOpen(false)}
            >
              SignUp
            </Link>
          )}

          {/* Logout */}
          {token && (
            <button
              onClick={onLogOutHandler}
              className="sm:ml-0 -ml-1 bg-rose-700 text-white
              cursor-pointer w-24 text-center font-semibold
              px-2 py-2 rounded-md
              hover:bg-rose-800
              hover:text-slate-300
              transition-all duration-150"
            >
              LogOut
            </button>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="sm:hidden flex items-center"
        >
          {navbarOpen ? (
            <RxCross2 className="text-white text-3xl" />
          ) : (
            <IoIosMenu className="text-white text-3xl" />
          )}
        </button>

      </div>
    </div>
  );
};

export default Navbar;
