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
} from "lucide-react";

function Homepage() {
  const [category, setCategory] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResult] = useState([]);
  const [showDropDown, setShowDropDown] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const fetchdata = async () => {
    try {
      let res = await fetch("https://ecom-api.shajinac.online/api/category");
      let data = await res.json();
      setCategory(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/cart", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      const data = await res.json();

      const count =
        data.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

      setCartCount(count);
    } catch (err) {
      console.log("Cart fetch error:", err);
    }
  };

  const handleSearch = async (value) => {
    setSearch(value);

    if (value.trim() === "") {
      setResult([]);
      setShowDropDown(false);
      return;
    }

    try {
      const res = await fetch(
        `https://ecom-api.shajinac.online/api/search/${value}`
      );
      const data = await res.json();

      setResult(data);
      setShowDropDown(true);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    fetchdata();
    fetchCart();
  }, []);

  return (
    <div className="min-h-screen bg-[#f1f3f6]">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-10 py-4">

          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">

              <Store
                size={26}
                className="text-white"
              />

            </div>

            <div className="leading-tight">

              <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">

                SHAAZ

              </h1>

              <p className="text-xs text-slate-500 font-medium tracking-wide">

                Modern Shopping Experience

              </p>

            </div>

          </Link>





          {/* ================= SEARCH ================= */}
          <div className="relative flex-1 max-w-4xl mx-8">

            <div
              className="
      flex
      items-center
      bg-white
      rounded-full
      border
      border-slate-200
      shadow-lg
      hover:shadow-xl
      focus-within:ring-4
      focus-within:ring-cyan-100
      focus-within:border-cyan-500
      transition-all
      duration-300
      overflow-hidden
    "
            >
              <div className="pl-5">
                <Search
                  size={22}
                  className="text-slate-400"
                />
              </div>

              <input
                type="text"
                placeholder="Search for products, brands & categories..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => setShowDropDown(true)}
                onBlur={() =>
                  setTimeout(() => setShowDropDown(false), 200)
                }
                className="
        w-full
        bg-transparent
        px-4
        py-4
        text-[15px]
        text-slate-700
        placeholder:text-slate-400
        outline-none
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
          px-5
          text-slate-400
          hover:text-red-500
          text-xl
          transition
        "
                >
                  ×
                </button>
              )}
            </div>

            {/* SEARCH RESULTS */}
            {showDropDown && results.length > 0 && (
              <div
                className="
        absolute
        mt-3
        w-full
        bg-white
        rounded-3xl
        border
        border-slate-200
        shadow-2xl
        overflow-hidden
        max-h-[450px]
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
            hover:bg-slate-50
            transition-all
            duration-200
            border-b
            last:border-b-0
          "
                  >
                    <div
                      className="
              w-16
              h-16
              rounded-2xl
              bg-slate-100
              flex
              items-center
              justify-center
              overflow-hidden
            "
                    >
                      <img
                        src={item.image}
                        alt={item.item}
                        className="w-12 h-12 object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800">
                        {item.item}
                      </h4>

                      <p className="text-sm text-slate-500">
                        Premium Quality Product
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-cyan-600 text-lg">
                        ₹{item.price}
                      </p>

                      <p className="text-xs text-green-500">
                        In Stock
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* ================= RIGHT NAV ================= */}
          <div className="hidden lg:flex items-center gap-5">

            {/* LOGIN */}
            <div
              className="
      flex
      items-center
      gap-3
      px-5
      py-2.5
      rounded-full
      bg-white
      border
      border-slate-200
      shadow-md
      hover:shadow-lg
      transition-all
      duration-300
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
      gap-3
      px-5
      py-3
      rounded-full
      bg-gradient-to-r
      from-cyan-500
      to-blue-600
      text-white
      shadow-lg
      hover:shadow-cyan-300
      hover:scale-105
      transition-all
      duration-300
    "
            >
              <ShoppingCart size={22} />

              <span className="font-semibold">
                Cart
              </span>

              {cartCount > 0 && (
                <span
                  className="
          absolute
          -top-2
          -right-2
          min-w-[24px]
          h-6
          px-1.5
          rounded-full
          bg-red-500
          text-white
          text-xs
          font-bold
          flex
          items-center
          justify-center
          border-2
          border-white
          animate-pulse
        "
                >
                  {cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </header>

      {/* ================= MODERN CATEGORY SECTION ================= */}
      <div className="w-full bg-gradient-to-b from-slate-50 to-white py-8">

        <div className="max-w-7xl mx-auto px-5 lg:px-10">

          {/* Section Heading */}
          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Shop by Category
              </h2>

              <p className="text-slate-500 mt-1">
                Explore your favourite categories
              </p>
            </div>

          </div>

          {/* Categories */}
          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-2">

            {category.map((item) => (
              <Link
                key={item._id}
                to={`/category/${item._id}`}
                className="
            group
            min-w-[150px]
            bg-white
            rounded-3xl
            border
            border-slate-200
            shadow-md
            hover:shadow-xl
            hover:-translate-y-2
            transition-all
            duration-300
            p-5
            flex
            flex-col
            items-center
          "
              >
                {/* Category Image */}
                <div
                  className="
              w-20
              h-20
              rounded-2xl
              bg-gradient-to-br
              from-cyan-50
              to-blue-100
              flex
              items-center
              justify-center
              overflow-hidden
              group-hover:scale-110
              transition-transform
              duration-300
            "
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-contain"
                  />
                </div>

                {/* Category Name */}
                <h3
                  className="
              mt-4
              text-base
              font-semibold
              text-slate-800
              text-center
              group-hover:text-cyan-600
              transition
            "
                >
                  {item.name}
                </h3>

                {/* Shop Button */}
                <span
                  className="
              mt-3
              text-sm
              font-medium
              text-cyan-600
              opacity-0
              group-hover:opacity-100
              transition
            "
                >
                  Explore →
                </span>
              </Link>
            ))}

          </div>

        </div>

      </div>
    


    {/* ================= HERO BANNER ================= */ }
    <div className="max-w-7xl mx-auto px-5 lg:px-10 mt-8">

      <div
        className="
      relative
      overflow-hidden
      rounded-[32px]
      bg-white
      shadow-2xl
      border
      border-slate-200
    "
      >
        <CarouselPage />
      </div>

    </div>

    {/* ================= FEATURED PRODUCTS ================= */ }
    <div className="max-w-7xl mx-auto px-5 lg:px-10 mt-12 mb-12">

      <div
        className="
      bg-white
      rounded-[32px]
      border
      border-slate-200
      shadow-xl
      overflow-hidden
    "
      >

        {/* Header */}
        <div
          className="
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-4
        px-8
        py-7
        border-b
        border-slate-100
      "
        >

          <div>

            <span
              className="
            inline-block
            px-4
            py-1
            rounded-full
            bg-cyan-100
            text-cyan-700
            text-sm
            font-semibold
          "
            >
              Featured Collection
            </span>

            <h2
              className="
            mt-3
            text-3xl
            lg:text-4xl
            font-extrabold
            bg-gradient-to-r
            from-slate-900
            via-cyan-600
            to-blue-600
            bg-clip-text
            text-transparent
          "
            >
              Best Deals For You
            </h2>

            <p className="mt-2 text-slate-500">

              Discover trending products with the best prices and exclusive offers.

            </p>

          </div>

          <button
            className="
          px-7
          py-3
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          text-white
          font-semibold
          shadow-lg
          hover:shadow-cyan-300
          hover:scale-105
          transition-all
          duration-300
        "
          >
            View All →
          </button>

        </div>

        {/* Products */}

        <div className="p-8">

          <Front_Product />

        </div>

      </div>

    </div>

    {/* ================= WHY SHOP WITH US ================= */ }
    <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-16">

      <div className="text-center mb-10">

        <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
          Why Choose Us
        </span>

        <h2 className="mt-4 text-4xl font-extrabold text-slate-900">
          Shopping Made
          <span className="text-cyan-600"> Simple & Secure</span>
        </h2>

        <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
          Enjoy fast delivery, secure payments and premium customer support with
          every order.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Card 1 */}
        <div
          className="
        group
        bg-white
        rounded-3xl
        p-8
        border
        border-slate-200
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">

            <Truck className="text-white" size={30} />

          </div>

          <h3 className="mt-6 text-2xl font-bold text-slate-900">
            Fast Delivery
          </h3>

          <p className="mt-3 text-slate-500 leading-7">
            Lightning-fast shipping with real-time order tracking and reliable
            doorstep delivery.
          </p>

          <button className="flex items-center gap-2 mt-6 text-cyan-600 font-semibold group-hover:gap-4 transition-all">
            Learn More
            <ArrowRight size={18} />
          </button>

        </div>

        {/* Card 2 */}
        <div
          className="
        group
        bg-white
        rounded-3xl
        p-8
        border
        border-slate-200
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">

            <ShieldCheck className="text-white" size={30} />

          </div>

          <h3 className="mt-6 text-2xl font-bold text-slate-900">
            Secure Payments
          </h3>

          <p className="mt-3 text-slate-500 leading-7">
            Shop with confidence using encrypted payment gateways and trusted
            checkout methods.
          </p>

          <button className="flex items-center gap-2 mt-6 text-green-600 font-semibold group-hover:gap-4 transition-all">
            Learn More
            <ArrowRight size={18} />
          </button>

        </div>

        {/* Card 3 */}
        <div
          className="
        group
        bg-white
        rounded-3xl
        p-8
        border
        border-slate-200
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">

            <Headphones className="text-white" size={30} />

          </div>

          <h3 className="mt-6 text-2xl font-bold text-slate-900">
            24/7 Support
          </h3>

          <p className="mt-3 text-slate-500 leading-7">
            Our customer support team is available around the clock to help with
            your orders and questions.
          </p>

          <button className="flex items-center gap-2 mt-6 text-purple-600 font-semibold group-hover:gap-4 transition-all">
            Learn More
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </div>
    </div>
  );
  }

  export default Homepage;