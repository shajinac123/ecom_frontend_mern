
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "./api.js";

function CategoryPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  const API_URL = BASE_URL.replace(/\/$/, "");

  // ==========================================
  // FETCH CATEGORY PRODUCTS
  // ==========================================
  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/api/category/${id}`);

      if (!res.ok) {
        throw new Error(`Failed to fetch products: ${res.status}`);
      }

      const data = await res.json();

      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // ==========================================
  // ADD TO CART
  // ==========================================
  const addToCart = async (item) => {
    const token = localStorage.getItem("login");

    // User not logged in
    if (!token) {
      const pendingProduct = {
        productId: item._id,
        quantity: 1,
      };

      localStorage.setItem(
        "pendingCartProduct",
        JSON.stringify(pendingProduct)
      );

      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/cart`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          productId: item._id,
          quantity: 1,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to add product to cart"
        );
      }

      alert(`${item.name || item.item || "Product"} added to cart 🛒`);
    } catch (err) {
      console.error("Add to cart error:", err);

      alert(
        err.message || "Something went wrong while adding to cart"
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-slate-500">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50">

      {/* ======================================
          TOP HEADER
      ====================================== */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
            <Link
              to="/"
              className="hover:text-cyan-600 transition"
            >
              Home
            </Link>

            <span>›</span>

            <span className="text-slate-800 font-medium">
              Category
            </span>
          </div>

          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Explore Products
              </h1>

              <p className="text-slate-500 mt-1">
                Discover products you'll love
              </p>
            </div>

            <div className="text-sm text-slate-500">
              <span className="font-semibold text-slate-800">
                {products.length}
              </span>{" "}
              products
            </div>

          </div>
        </div>
      </div>

      {/* ======================================
          PRODUCTS SECTION
      ====================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* No products */}
        {products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 py-20 text-center">

            <div className="text-5xl mb-4">
              🛍️
            </div>

            <h2 className="text-xl font-semibold text-slate-800">
              No products found
            </h2>

            <p className="text-slate-500 mt-2">
              There are currently no products in this category.
            </p>

            <Link
              to="/"
              className="
                inline-block
                mt-6
                px-6
                py-2.5
                rounded-lg
                bg-cyan-500
                text-white
                font-semibold
                hover:bg-cyan-600
                transition
              "
            >
              Continue Shopping
            </Link>

          </div>
        ) : (

          /* ==================================
             PRODUCT GRID
          ================================== */
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5
              gap-4
              sm:gap-5
            "
          >

            {products.map((item) => {

              const productName =
                item.name ||
                item.item ||
                "Product";

              const hasSizes =
                Array.isArray(item.sizes) &&
                item.sizes.length > 0;

              return (
                <div
                  key={item._id}
                  className="
                    group
                    bg-white
                    rounded-2xl
                    border
                    border-slate-200
                    overflow-hidden
                    hover:shadow-xl
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >

                  {/* ============================
                      IMAGE
                  ============================ */}
                  <Link to={`/product/${item._id}`}>

                    <div
                      className="
                        relative
                        h-48
                        sm:h-52
                        bg-slate-50
                        flex
                        items-center
                        justify-center
                        overflow-hidden
                      "
                    >

                      {/* Discount */}
                      <span
                        className="
                          absolute
                          top-3
                          left-3
                          z-10
                          bg-green-500
                          text-white
                          text-[11px]
                          font-bold
                          px-2
                          py-1
                          rounded-md
                        "
                      >
                        20% OFF
                      </span>

                      {/* Wishlist */}
                      <button
                        type="button"
                        onClick={(e) => e.preventDefault()}
                        className="
                          absolute
                          top-3
                          right-3
                          z-10
                          w-8
                          h-8
                          rounded-full
                          bg-white
                          shadow-sm
                          flex
                          items-center
                          justify-center
                          text-slate-500
                          hover:text-red-500
                          hover:scale-110
                          transition
                        "
                      >
                        ♡
                      </button>

                      <img
                        src={
                          item.image ||
                          "https://via.placeholder.com/300"
                        }
                        alt={productName}
                        className="
                          w-full
                          h-full
                          object-contain
                          p-5
                          group-hover:scale-110
                          transition-transform
                          duration-500
                        "
                      />

                    </div>

                  </Link>

                  {/* ============================
                      DETAILS
                  ============================ */}
                  <div className="p-4">

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">

                      <span
                        className="
                          bg-green-600
                          text-white
                          text-[11px]
                          font-semibold
                          px-1.5
                          py-0.5
                          rounded
                        "
                      >
                        4.3 ★
                      </span>

                      <span className="text-xs text-slate-400">
                        • Popular
                      </span>

                    </div>

                    {/* Product Name */}
                    <Link to={`/product/${item._id}`}>

                      <h2
                        className="
                          text-sm
                          sm:text-base
                          font-semibold
                          text-slate-800
                          line-clamp-2
                          min-h-[40px]
                          hover:text-cyan-600
                          transition
                        "
                      >
                        {productName}
                      </h2>

                    </Link>

                    {/* Description */}
                    {item.description && (
                      <p
                        className="
                          text-xs
                          text-slate-500
                          mt-1
                          line-clamp-1
                        "
                      >
                        {item.description}
                      </p>
                    )}

                    {/* Sizes */}
                    {hasSizes && (
                      <div className="mt-3">

                        <p className="text-xs text-slate-500 mb-1">
                          Available sizes
                        </p>

                        <div className="flex gap-1.5 flex-wrap">

                          {item.sizes.slice(0, 4).map((size) => (
                            <span
                              key={size}
                              className="
                                text-[11px]
                                border
                                border-slate-300
                                rounded
                                px-2
                                py-1
                                text-slate-600
                                bg-white
                              "
                            >
                              {size}
                            </span>
                          ))}

                        </div>

                      </div>
                    )}

                    {/* Price */}
                    <div className="mt-4 flex items-center gap-2">

                      <span className="text-lg font-bold text-slate-900">
                        ₹{item.price}
                      </span>

                      <span className="text-xs text-slate-400 line-through">
                        ₹{Math.round(item.price * 1.2)}
                      </span>

                    </div>

                    {/* Buttons */}
                    <div className="mt-4 flex gap-2">

                      <Link
                        to={`/product/${item._id}`}
                        className="
                          flex-1
                          text-center
                          border
                          border-cyan-500
                          text-cyan-600
                          py-2
                          rounded-lg
                          text-sm
                          font-semibold
                          hover:bg-cyan-50
                          transition
                        "
                      >
                        View
                      </Link>

                      <button
                        onClick={() => addToCart(item)}
                        className="
                          flex-1
                          bg-gradient-to-r
                          from-cyan-500
                          to-blue-600
                          text-white
                          py-2
                          rounded-lg
                          text-sm
                          font-semibold
                          hover:opacity-90
                          active:scale-95
                          transition
                        "
                      >
                        🛒 Add
                      </button>

                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default CategoryPage;
