import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  ChevronDown,
  Package,
} from "lucide-react";

function LoginDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      
      {/* Login Button */}
      <button
        onMouseEnter={() => setOpen(true)}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200
        ${
          open
            ? "bg-blue-600 text-white"
            : "bg-white text-black hover:bg-blue-600 hover:text-white"
        }`}
      >
        <User size={18} />

        <span className="font-medium text-sm">
          Login
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="absolute top-12 right-0 w-72 bg-white shadow-2xl rounded-md border z-50 overflow-hidden pointer-events-auto"
        >

          {/* Top Section */}
          <div className="flex items-center justify-between px-5 py-4 border-b">
            <p className="text-sm text-gray-700">
              New customer?
            </p>

            <Link
              to="/register"
              className="text-blue-600 font-semibold text-sm"
            >
              Sign Up
            </Link>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            

            <Link
             to="/login"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition">
              <User size={18} className="text-black" />

              <span className="text-sm font-medium">
                Login
              </span>
              </Link>
            <Link
              to="/UserAccount"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition"
            >
              <User size={18} className="text-black" />

              <span className="text-sm font-medium">
                My Profile
              </span>
            </Link>

            <Link
              to="/UserOrders"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition"
            >
              <Package size={18} className="text-black" />

              <span className="text-sm font-medium">
                Orders
              </span>
            </Link>

          </div>
        </div>
      )}
    </div>
  );
}

export default LoginDropdown;