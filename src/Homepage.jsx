import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Front_Product from "./Front_product";
import CarouselPage from "./CarouselPage";
import LoginDropdown from "./LoginDropDown";
import {
  ShoppingCart,
  Search,
  User,
  Store,
  ChevronDown,
} from "lucide-react";

function Homepage() {
  const [category, setCategory] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResult] = useState([]);
  const [showDropDown, setShowDropDown] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const fetchdata = async () => {
    try {
      let res = await fetch("http://54.196.231.231:5000/api/category");
      let data = await res.json();
      setCategory(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch("http://54.196.231.231:5000/api/cart", {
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
        `http://54.196.231.231:5000/api/search/${value}`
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
      <header className="bg-white shadow-sm sticky top-0 z-50">

        <div className="flex items-center justify-between px-4 md:px-10 py-3 gap-5">

          {/* LOGO */}
          <Link to="/" className="flex flex-col leading-none">
            <h1 className="text-2xl font-bold text-blue-600">
              SHAAZ
            </h1>

            <p className="text-[11px] italic text-gray-500">
              Explore
              <span className="text-yellow-500 font-semibold ml-1">
                Plus
              </span>
            </p>
          </Link>

          {/* SEARCH */}
          <div className="relative flex-1 max-w-3xl">

            <div className="flex items-center bg-[#f0f5ff] rounded-lg overflow-hidden border border-blue-100">

              <Search className="ml-3 text-gray-500" size={20} />

              <input
                type="text"
                placeholder="Search for Products, Brands and More"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => setShowDropDown(true)}
                onBlur={() =>
                  setTimeout(() => setShowDropDown(false), 200)
                }
                className="w-full bg-transparent px-3 py-3 outline-none text-sm"
              />
            </div>

            {/* SEARCH DROPDOWN */}
            {showDropDown && results.length > 0 && (
              <div className="absolute top-14 left-0 w-full bg-white rounded-lg shadow-2xl border max-h-96 overflow-y-auto z-50">

                {results.map((item) => (
                  <Link
                    to={`/product/${item._id}`}
                    key={item._id}
                    className="flex items-center gap-4 p-3 hover:bg-gray-100 transition"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="w-14 h-14 object-contain"
                    />

                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {item.item}
                      </p>

                      <p className="text-green-600 font-semibold text-sm">
                        ₹{item.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT NAV */}
          <div className="hidden md:flex items-center gap-8">

            {/* LOGIN */}
            <LoginDropdown />

           

            {/* CART */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2"
            >
              <ShoppingCart size={22} />

              <span className="font-medium">Cart</span>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            

          </div>
        </div>
      </header>

      {/* ================= CATEGORY SECTION ================= */}
      <div className="bg-white mt-2 shadow-sm px-4 md:px-10 py-4 overflow-x-auto">

        <div className="flex gap-6 justify-start md:justify-center whitespace-nowrap">

          {category.map((item) => (
            <Link
              to={`/category/${item._id}`}
              key={item._id}
              className="flex flex-col items-center group min-w-[80px]"
            >
              <div className="w-16 h-10 bg-gray-50 rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-contain group-hover:scale-110 transition"
                />
              </div>

              <span className="text-sm mt-2 font-medium group-hover:text-blue-600">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ================= CAROUSEL ================= */}
      <div className="w-[98%] md:w-[95%] mx-auto mt-4">

        <div className="rounded-lg overflow-hidden shadow-sm">
          <CarouselPage />
        </div>
      </div>

      {/* ================= OFFER SECTION ================= */}
      <div className="w-[95%] mx-auto mt-6">

        <div className="bg-white rounded-lg shadow-sm p-5">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-semibold">
              Best Deals For You
            </h2>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 transition">
              View All
            </button>
          </div>

          <Front_Product />
        </div>
      </div>

      {/* ================= EXTRA BANNER ================= */}
      <div className="w-[95%] mx-auto mt-6 mb-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <img
            src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/9c3f8ef9d7c3b2f7.jpg?q=20"
            alt=""
            className="rounded-lg shadow-sm w-full"
          />

          <img
            src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/4f4b6c1f6f4d9b8f.jpg?q=20"
            alt=""
            className="rounded-lg shadow-sm w-full"
          />

          <img
            src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/fd8d1b44570f4f2f.jpg?q=20"
            alt=""
            className="rounded-lg shadow-sm w-full"
          />
        </div>
      </div>

    </div>
  );
}

export default Homepage;