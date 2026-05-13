import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Package, List, ShoppingCart, LogOut } from "lucide-react";

function DashBoardLayout() {
  const location = useLocation();

  const menu = [
    {
      name: "Products",
      path: "/admin/product",
      icon: <Package size={18} />,
    },
    {
      name:"Product Management",
      path:"/admin/product/list",
      icon:<Package size={18} />,
    },
    {
      name: "Categories",
      path: "/admin/category",
      icon: <List size={18} />,
    },
    {
      name: "Category Management",
      path: "/admin/category/list",
      icon: <List size={18} />,
    },
    {
      name: "Orders",
      path: "/admin/orderPage",
      icon: <ShoppingCart size={18} />,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col shadow-sm">

        {/* Logo */}
        <div className="p-5 text-xl font-bold text-blue-600 border-b">
          SHAAZ Admin
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menu.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                location.pathname === item.path
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center border-b">
          <h1 className="text-lg font-semibold text-gray-700">
            Admin Dashboard
          </h1>

          <Link
            to="/"
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            <LogOut size={16} />
            Logout
          </Link>
        </header>

        {/* Content */}
        <main className="p-6 overflow-y-auto flex-1">
          <div className="bg-white p-6 rounded-xl shadow-sm min-h-full">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}

export default DashBoardLayout;