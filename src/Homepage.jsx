
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Front_Product from "./Front_product";
import CarouselPage from "./CarouselPage";
import LoginDropdown from "./LoginDropDown";

import {
  Truck,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Store,
  Search,
  ShoppingCart,
  Sparkles,
  ChevronRight,
  Heart,
  RotateCcw,
} from "lucide-react";

import { BASE_URL } from "./api.js";

function Homepage() {
  const [category, setCategory] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResult] = useState([]);
  const [showDropDown, setShowDropDown] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const API_URL = BASE_URL.replace(/\/$/, "");

  // ==========================================
  // FETCH CATEGORIES
  // ==========================================
  const fetchdata = async () => {
    try {
      const res = await fetch(`${API_URL}/api/category`);

      if (!res.ok) {
        throw new Error("Failed to fetch categories");
      }

      const data = await res.json();
      setCategory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Category fetch error:", err);
      setCategory([]);
    }
  };

  // ==========================================
  // FETCH CART
  // ==========================================
  const fetchCart = async () => {
    const token = localStorage.getItem("login");

    // Don't call protected cart API if user isn't logged in
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        setCartCount(0);
        return;
      }

      const data = await res.json();

      const count =
        data.items?.reduce(
          (acc, item) => acc + Number(item.quantity || 0),
          0
        ) || 0;

      setCartCount(count);
    } catch (err) {
      console.error("Cart fetch error:", err);
      setCartCount(0);
    }
  };

  // ==========================================
  // SEARCH
  // ==========================================
  const handleSearch = async (value) => {
    setSearch(value);

    if (value.trim() === "") {
      setResult([]);
      setShowDropDown(false);
      return;
    }

    try {
      const res = await fetch(
        `${API_URL}/api/search/${encodeURIComponent(value)}`
      );

      if (!res.ok) {
        throw new Error("Search failed");
      }

      const data = await res.json();

      setResult(Array.isArray(data) ? data : []);
      setShowDropDown(true);
    } catch (err) {
      console.error("Search error:", err);
      setResult([]);
    }
  };

  useEffect(() => {
    fetchdata();
    fetchCart();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-800">

      {/* =====================================================
          HEADER
      ===================================================== */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">

        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">

          <div className="h-[78px] flex items-center gap-4 lg:gap-8">

            {/* LOGO */}
            <Link
              to="/"
              className="flex items-center gap-3 shrink-0 group"
            >
              <div
                className="
                  w-11
                  h-11
                  rounded-2xl
                  bg-gradient-to-br
                  from-cyan-500
                  via-blue-600
                  to-indigo-600
                  flex
                  items-center
                  justify-center
                  shadow-lg
                  shadow-blue-200
                  group-hover:scale-105
                  transition
                "
              >
                <Store
                  size={23}
                  className="text-white"
                />
              </div>

              <div className="hidden sm:block leading-none">
                <h1
                  className="
                    text-2xl
                    font-black
                    tracking-tight
                    bg-gradient-to-r
                    from-cyan-600
                    to-indigo-600
                    bg-clip-text
                    text-transparent
                  "
                >
                  SHAAZ
                </h1>

                <p className="text-[10px] text-slate-400 font-semibold tracking-widest mt-1">
                  SHOP SMART
                </p>
              </div>
            </Link>

            {/* SEARCH */}
            <div className="relative flex-1 max-w-3xl">

              <div
                className="
                  flex
                  items-center
                  bg-slate-100
                  rounded-2xl
                  border
                  border-transparent
                  focus-within:bg-white
                  focus-within:border-cyan-400
                  focus-within:ring-4
                  focus-within:ring-cyan-100
                  transition-all
                  overflow-hidden
                "
              >
                <div className="pl-4 text-slate-400">
                  <Search size={21} />
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => {
                    if (results.length > 0) {
                      setShowDropDown(true);
                    }
                  }}
                  onBlur={() =>
                    setTimeout(() => setShowDropDown(false), 200)
                  }
                  placeholder="Search products, categories..."
                  className="
                    w-full
                    bg-transparent
                    px-4
                    py-3.5
                    outline-none
                    text-sm
                    text-slate-700
                    placeholder:text-slate-400
                  "
                />

                {search && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setResult([]);
                      setShowDropDown(false);
                    }}
                    className="
                      px-4
                      text-xl
                      text-slate-400
                      hover:text-red-500
                    "
                  >
                    ×
                  </button>
                )}
              </div>

              {/* SEARCH DROPDOWN */}
              {showDropDown && results.length > 0 && (
                <div
                  className="
                    absolute
                    top-full
                    left-0
                    right-0
                    mt-2
                    bg-white
                    rounded-2xl
                    border
                    border-slate-200
                    shadow-2xl
                    overflow-hidden
                    max-h-[420px]
                    overflow-y-auto
                    z-50
                  "
                >
                  {results.map((item) => (
                    <Link
                      key={item._id}
                      to={`/product/${item._id}`}
                      className="
                        flex
                        items-center
                        gap-4
                        p-4
                        border-b
                        border-slate-100
                        last:border-0
                        hover:bg-slate-50
                        transition
                      "
                    >
                      <div
                        className="
                          w-14
                          h-14
                          rounded-xl
                          bg-slate-100
                          flex
                          items-center
                          justify-center
                          overflow-hidden
                          shrink-0
                        "
                      >
                        <img
                          src={
                            item.image ||
                            "https://via.placeholder.com/100"
                          }
                          alt={item.name || item.item}
                          className="w-11 h-11 object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-slate-800 truncate">
                          {item.name || item.item}
                        </h4>

                        <p className="text-xs text-slate-400 mt-1">
                          View product details
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-cyan-600">
                          ₹{item.price}
                        </p>

                        <p className="text-xs text-green-500 mt-1">
                          Available
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* DESKTOP ACTIONS */}
            <div className="hidden md:flex items-center gap-3">

              {/* LOGIN */}
              <div
                className="
                  px-4
                  py-2.5
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  hover:border-cyan-300
                  hover:shadow-sm
                  transition
                "
              >
                <LoginDropdown />
              </div>

              {/* CART */}
              <Link
                to="/cart"
                className="
                  relative
                  flex
                  items-center
                  gap-2
                  px-5
                  py-3
                  rounded-xl
                  bg-slate-900
                  text-white
                  hover:bg-cyan-600
                  transition
                "
              >
                <ShoppingCart size={20} />

                <span className="font-semibold text-sm">
                  Cart
                </span>

                {cartCount > 0 && (
                  <span
                    className="
                      absolute
                      -top-2
                      -right-2
                      min-w-[23px]
                      h-[23px]
                      px-1
                      rounded-full
                      bg-red-500
                      border-2
                      border-white
                      text-white
                      text-[11px]
                      font-bold
                      flex
                      items-center
                      justify-center
                    "
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>


      {/* =====================================================
          CATEGORY NAVIGATION
      ===================================================== */}
      <section className="bg-white border-b border-slate-100">

        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-5">

          <div className="flex items-center justify-between mb-4">

            <div>
              <div className="flex items-center gap-2">
                <Sparkles
                  size={18}
                  className="text-cyan-500"
                />

                <h2 className="font-bold text-slate-900">
                  Shop by Category
                </h2>
              </div>

              <p className="text-xs text-slate-400 mt-1">
                Find exactly what you're looking for
              </p>
            </div>

            <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-cyan-600">
              Explore all
              <ChevronRight size={15} />
            </span>
          </div>

          <div
            className="
              flex
              gap-4
              overflow-x-auto
              pb-2
              scrollbar-hide
            "
          >
            {category.map((item) => (
              <Link
                key={item._id}
                to={`/category/${item._id}`}
                className="
                  group
                  min-w-[125px]
                  sm:min-w-[145px]
                  rounded-2xl
                  bg-slate-50
                  border
                  border-slate-100
                  p-3
                  hover:bg-white
                  hover:border-cyan-200
                  hover:shadow-lg
                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    w-full
                    h-20
                    rounded-xl
                    bg-white
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                    group-hover:scale-[1.02]
                    transition
                  "
                >
                  <img
                    src={
                      item.image ||
                      "https://via.placeholder.com/100"
                    }
                    alt={item.name}
                    className="w-14 h-14 object-contain"
                  />
                </div>

                <h3
                  className="
                    text-sm
                    font-semibold
                    text-center
                    mt-3
                    text-slate-700
                    group-hover:text-cyan-600
                    truncate
                  "
                >
                  {item.name}
                </h3>

                <div className="flex justify-center mt-1">
                  <span className="text-[10px] text-slate-400 group-hover:text-cyan-500">
                    Shop now →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* =====================================================
          HERO
      ===================================================== */}
      <main>

        <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">

          <div
            className="
              overflow-hidden
              rounded-3xl
              bg-white
              border
              border-slate-200
              shadow-sm
            "
          >
            <CarouselPage />
          </div>
        </section>


        {/* =====================================================
            PROMO STRIP
        ===================================================== */}
        <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 mt-6">

          <div
            className="
              rounded-2xl
              bg-gradient-to-r
              from-slate-900
              via-blue-900
              to-cyan-700
              px-6
              py-5
              text-white
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-4
            "
          >
            <div className="flex items-center gap-4">

              <div className="hidden sm:flex w-11 h-11 rounded-xl bg-white/10 items-center justify-center">
                <Sparkles size={21} />
              </div>

              <div>
                <p className="text-sm font-bold">
                  Special deals are waiting for you
                </p>

                <p className="text-xs text-white/70 mt-1">
                  Discover new arrivals and exclusive offers.
                </p>
              </div>
            </div>

            <Link
              to="/"
              className="
                self-start
                md:self-auto
                flex
                items-center
                gap-2
                px-5
                py-2.5
                rounded-xl
                bg-white
                text-slate-900
                text-sm
                font-bold
                hover:bg-cyan-50
                transition
              "
            >
              Shop Now
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>


        {/* =====================================================
            FEATURED PRODUCTS
        ===================================================== */}
        <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 mt-10">

          <div
            className="
              bg-white
              rounded-3xl
              border
              border-slate-200
              shadow-sm
              overflow-hidden
            "
          >

            {/* SECTION HEADER */}
            <div
              className="
                px-6
                sm:px-8
                py-7
                border-b
                border-slate-100
                flex
                flex-col
                sm:flex-row
                sm:items-end
                sm:justify-between
                gap-4
              "
            >
              <div>

                <div className="flex items-center gap-2">

                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      bg-cyan-50
                      text-cyan-600
                      text-xs
                      font-bold
                    "
                  >
                    TRENDING NOW
                  </span>

                </div>

                <h2
                  className="
                    mt-3
                    text-2xl
                    sm:text-3xl
                    font-black
                    text-slate-900
                  "
                >
                  Best Picks For You
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Fresh products, great prices and everyday essentials.
                </p>

              </div>

              <Link
                to="/"
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  font-bold
                  text-cyan-600
                  hover:text-blue-600
                  transition
                "
              >
                View all products
                <ArrowRight size={17} />
              </Link>

            </div>

            {/* PRODUCTS */}
            <div className="p-4 sm:p-6 lg:p-8">
              <Front_Product />
            </div>

          </div>
        </section>


        {/* =====================================================
            WHY SHOP WITH US
        ===================================================== */}
        <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 mt-12 mb-16">

          <div className="text-center mb-8">

            <span
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-white
                border
                border-slate-200
                text-xs
                font-bold
                text-slate-600
              "
            >
              <ShieldCheck
                size={15}
                className="text-cyan-500"
              />
              SHOP WITH CONFIDENCE
            </span>

            <h2
              className="
                mt-4
                text-2xl
                sm:text-3xl
                font-black
                text-slate-900
              "
            >
              Everything You Need,
              <span className="text-cyan-600">
                {" "}Made Simple
              </span>
            </h2>

            <p className="mt-2 text-sm text-slate-400 max-w-xl mx-auto">
              A smooth shopping experience from discovering products
              to receiving your order.
            </p>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* DELIVERY */}
            <div
              className="
                group
                bg-white
                rounded-2xl
                border
                border-slate-200
                p-6
                hover:border-cyan-200
                hover:shadow-xl
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-cyan-50
                  text-cyan-600
                  flex
                  items-center
                  justify-center
                  group-hover:scale-110
                  transition
                "
              >
                <Truck size={23} />
              </div>

              <h3 className="mt-5 font-bold text-lg text-slate-900">
                Fast Delivery
              </h3>

              <p className="mt-2 text-sm text-slate-400 leading-6">
                Quick and reliable delivery directly to your doorstep.
              </p>
            </div>


            {/* SECURITY */}
            <div
              className="
                group
                bg-white
                rounded-2xl
                border
                border-slate-200
                p-6
                hover:border-green-200
                hover:shadow-xl
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-green-50
                  text-green-600
                  flex
                  items-center
                  justify-center
                  group-hover:scale-110
                  transition
                "
              >
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-5 font-bold text-lg text-slate-900">
                Secure Payments
              </h3>

              <p className="mt-2 text-sm text-slate-400 leading-6">
                Safe and secure checkout for every purchase.
              </p>
            </div>


            {/* SUPPORT */}
            <div
              className="
                group
                bg-white
                rounded-2xl
                border
                border-slate-200
                p-6
                hover:border-purple-200
                hover:shadow-xl
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-purple-50
                  text-purple-600
                  flex
                  items-center
                  justify-center
                  group-hover:scale-110
                  transition
                "
              >
                <Headphones size={23} />
              </div>

              <h3 className="mt-5 font-bold text-lg text-slate-900">
                Customer Support
              </h3>

              <p className="mt-2 text-sm text-slate-400 leading-6">
                We're here to help whenever you need us.
              </p>
            </div>


            {/* RETURNS */}
            <div
              className="
                group
                bg-white
                rounded-2xl
                border
                border-slate-200
                p-6
                hover:border-orange-200
                hover:shadow-xl
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-orange-50
                  text-orange-600
                  flex
                  items-center
                  justify-center
                  group-hover:scale-110
                  transition
                "
              >
                <RotateCcw size={23} />
              </div>

              <h3 className="mt-5 font-bold text-lg text-slate-900">
                Easy Returns
              </h3>

              <p className="mt-2 text-sm text-slate-400 leading-6">
                Hassle-free returns for a worry-free shopping experience.
              </p>
            </div>

          </div>
        </section>


        {/* =====================================================
            FOOTER CTA
        ===================================================== */}
        <section className="bg-slate-900">

          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-12">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div>
                <div className="flex items-center gap-2 text-cyan-400">
                  <Sparkles size={18} />
                  <span className="text-sm font-bold">
                    SHAAZ
                  </span>
                </div>

                <h2 className="mt-3 text-2xl sm:text-3xl font-black text-white">
                  Your next favourite product is waiting.
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Explore our collection and find something you'll love.
                </p>
              </div>

              <Link
                to="/"
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-6
                  py-3
                  rounded-xl
                  bg-cyan-500
                  text-white
                  font-bold
                  hover:bg-cyan-400
                  transition
                "
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </section>

      </main>

    </div>
  );
}

export default Homepage;

