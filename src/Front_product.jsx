import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "./api.js";

export default function Front_Product() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = BASE_URL.replace(/\/$/, "");

  // ==========================================
  // FETCH ALL PRODUCTS
  // Login is NOT required
  // ==========================================
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/api/product`);

      if (!res.ok) {
        throw new Error(
          `Failed to fetch products: ${res.status}`
        );
      }

      const data = await res.json();

      console.log("Products from database:", data);

      setProducts(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ADD PRODUCT TO CART
  // ==========================================
  const addToCart = async (product) => {
    const token = localStorage.getItem("login");

    const productName =
      product.name ||
      product.item ||
      "Product";

    // ========================================
    // PRODUCT HAS SIZES
    // ========================================
    const hasSizes =
      Array.isArray(product.sizes) &&
      product.sizes.length > 0;

    /*
      If this is a clothing product, don't add
      it directly from this page because the user
      must choose a size first.

      Send them to ProductPage.
    */
    if (hasSizes) {
      navigate(`/product/${product._id}`);
      return;
    }

    // ========================================
    // USER NOT LOGGED IN
    // ========================================
    if (!token) {
      const pendingProduct = {
        productId: product._id,
        quantity: 1,
        size: null,
      };

      localStorage.setItem(
        "pendingCartProduct",
        JSON.stringify(pendingProduct)
      );

      navigate("/login");
      return;
    }

    // ========================================
    // USER LOGGED IN
    // ========================================
    try {
      const res = await fetch(
        `${API_URL}/api/cart`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            productId: product._id,
            quantity: 1,
            size: null,
          }),
        }
      );

      const data = await res
        .json()
        .catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message ||
            `Failed to add to cart: ${res.status}`
        );
      }

      alert(`${productName} added to cart 🛒`);

    } catch (err) {
      console.error(
        "Add to cart error:",
        err
      );

      alert(
        err.message ||
          "Something went wrong while adding to cart"
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <div className="text-center">

          <div
            className="
              w-10
              h-10
              border-4
              border-cyan-500
              border-t-transparent
              rounded-full
              animate-spin
              mx-auto
              mb-4
            "
          />

          <p className="text-gray-600 text-lg">
            Loading products...
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // NO PRODUCTS
  // ==========================================
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="text-center">

          <p className="text-gray-600 text-lg">
            No products available.
          </p>

          <button
            onClick={fetchProducts}
            className="
              mt-4
              px-5
              py-2
              bg-cyan-500
              text-white
              rounded-lg
              hover:bg-cyan-600
            "
          >
            Try Again
          </button>

        </div>

      </div>
    );
  }

  // ==========================================
  // PRODUCTS
  // ==========================================
  return (
    <div className="bg-gray-100 min-h-screen px-4 sm:px-6 py-6">

      {/* PAGE HEADING */}
      <div className="max-w-7xl mx-auto mb-6">

        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          All Products
        </h1>

        <p className="text-gray-500 mt-1">
          Explore our latest products
        </p>

      </div>

      {/* PRODUCT GRID */}
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          gap-4
        "
      >

        {products.map((product) => {

          const productName =
            product.name ||
            product.item ||
            "Product";

          const hasSizes =
            Array.isArray(product.sizes) &&
            product.sizes.length > 0;

          return (
            <div
              key={product._id}
              className="
                bg-white
                border
                border-slate-200
                rounded-xl
                overflow-hidden
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                p-3
              "
            >

              {/* PRODUCT IMAGE */}
              <Link
                to={`/product/${product._id}`}
              >
                <div
                  className="
                    h-40
                    sm:h-44
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                    bg-slate-50
                    rounded-lg
                  "
                >

                  <img
                    src={
                      product.image ||
                      "https://via.placeholder.com/150"
                    }
                    alt={productName}
                    className="
                      h-full
                      max-w-full
                      object-contain
                      hover:scale-110
                      transition-transform
                      duration-300
                    "
                  />

                </div>
              </Link>

              {/* PRODUCT NAME */}
              <Link
                to={`/product/${product._id}`}
              >
                <h2
                  className="
                    text-sm
                    mt-3
                    text-gray-700
                    line-clamp-2
                    hover:text-cyan-600
                    font-medium
                    min-h-[40px]
                  "
                >
                  {productName}
                </h2>
              </Link>

              {/* SIZE INFORMATION */}
              {hasSizes && (
                <div className="mt-2">

                  <div className="flex flex-wrap gap-1">

                    {product.sizes
                      .slice(0, 5)
                      .map((size) => (
                        <span
                          key={size}
                          className="
                            text-xs
                            border
                            border-gray-300
                            rounded
                            px-2
                            py-1
                            text-gray-600
                          "
                        >
                          {size}
                        </span>
                      ))}

                  </div>

                </div>
              )}

              {/* PRICE */}
              <div
                className="
                  mt-3
                  flex
                  items-center
                  gap-2
                  flex-wrap
                "
              >

                <span className="text-lg font-bold text-black">
                  ₹{product.price}
                </span>

                <span
                  className="
                    text-xs
                    text-green-600
                    font-semibold
                  "
                >
                  20% OFF
                </span>

              </div>

              {/* VIEW DETAILS */}
              <Link
                to={`/product/${product._id}`}
                className="
                  block
                  w-full
                  mt-3
                  text-center
                  border
                  border-cyan-500
                  text-cyan-600
                  py-2
                  rounded-lg
                  font-semibold
                  hover:bg-cyan-50
                  transition
                "
              >
                View Details
              </Link>

              {/* ADD TO CART */}
              <button
                onClick={() =>
                  addToCart(product)
                }
                className="
                  w-full
                  mt-2
                  rounded-lg
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  text-white
                  py-2
                  font-semibold
                  hover:opacity-90
                  active:scale-95
                  transition
                "
              >
                {hasSizes
                  ? "Select Size"
                  : "🛒 Add to Cart"}
              </button>

            </div>
          );
        })}

      </div>

    </div>
  );
}

