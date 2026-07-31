import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "./api.js";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const API_URL = BASE_URL.replace(/\/$/, "");

  const token = localStorage.getItem("login");

  // ==========================================
  // FETCH PRODUCT
  // ==========================================
  const fetchData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/product/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch product");
      }

      const data = await res.json();

      console.log("Product:", data);

      setProduct(data);
      setSelectedImage(data?.image || "");

    } catch (error) {
      console.error("Product fetch error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // ==========================================
  // PRODUCT NAME
  // ==========================================
  const productName =
    product?.name ||
    product?.item ||
    "Product";

  // ==========================================
  // CHECK WHETHER PRODUCT HAS SIZES
  // ==========================================
  const hasSizes =
    Array.isArray(product?.sizes) &&
    product.sizes.length > 0;

  // ==========================================
  // INCREASE QUANTITY
  // ==========================================
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  // ==========================================
  // DECREASE QUANTITY
  // ==========================================
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // ==========================================
  // ADD TO CART
  // ==========================================
  const addToCart = async () => {
    // Size required for clothing products
    if (hasSizes && !selectedSize) {
      alert("Please select a size first.");
      return;
    }

    // ========================================
    // NOT LOGGED IN
    // ========================================
    if (!token) {
      const pendingProduct = {
        productId: product._id,
        quantity,
        size: selectedSize || null,
      };

      localStorage.setItem(
        "pendingCartProduct",
        JSON.stringify(pendingProduct)
      );

      navigate("/login");
      return;
    }

    // ========================================
    // LOGGED IN
    // ========================================
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/api/cart`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          productId: product._id,
          quantity,
          size: selectedSize || null,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to add product to cart"
        );
      }

      alert(`${productName} added to cart 🛒`);

    } catch (error) {
      console.error("Add to cart error:", error);

      alert(
        error.message ||
          "Something went wrong while adding to cart"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // BUY NOW
  // ==========================================
  const buyNow = async () => {
    if (hasSizes && !selectedSize) {
      alert("Please select a size first.");
      return;
    }

    const token = localStorage.getItem("login");

    // If not logged in, save product information
    if (!token) {
      const pendingProduct = {
        productId: product._id,
        quantity,
        size: selectedSize || null,
      };

      localStorage.setItem(
        "pendingCartProduct",
        JSON.stringify(pendingProduct)
      );

      navigate("/login");
      return;
    }

    try {
      await addToCart();
      navigate("/cart");
    } catch (error) {
      console.error(error);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-gray-600 text-lg">
          Loading product...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 md:px-8">

      {/* ======================================
          PRODUCT NAME HEADING
      ====================================== */}
      <div className="max-w-7xl mx-auto mb-6">

        <p className="text-sm text-gray-500 mb-2">
          Home / Products / {productName}
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
          {productName}
        </h1>

      </div>

      {/* ======================================
          PRODUCT CARD
      ====================================== */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">

          {/* ==================================
              LEFT SIDE - IMAGES
          ================================== */}
          <div className="flex gap-5">

            {/* Thumbnail */}
            <div className="flex flex-col gap-3">

              {product.image && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage(product.image)
                  }
                  className={`
                    w-20
                    h-20
                    rounded-xl
                    border-2
                    flex
                    items-center
                    justify-center
                    bg-white
                    ${
                      selectedImage === product.image
                        ? "border-cyan-500"
                        : "border-gray-200"
                    }
                  `}
                >
                  <img
                    src={product.image}
                    alt={productName}
                    className="w-16 h-16 object-contain"
                  />
                </button>
              )}

            </div>

            {/* Main Image */}
            <div className="flex-1 min-h-[450px] flex items-center justify-center bg-slate-50 rounded-2xl">

              <img
                src={
                  selectedImage ||
                  product.image ||
                  "https://via.placeholder.com/400"
                }
                alt={productName}
                className="
                  max-h-[450px]
                  max-w-full
                  object-contain
                  hover:scale-105
                  transition-transform
                  duration-300
                "
              />

            </div>

          </div>

          {/* ==================================
              RIGHT SIDE - DETAILS
          ================================== */}
          <div className="flex flex-col">

            {/* Product Name */}
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              {productName}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">

              <span className="bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                4.5 ★
              </span>

              <span className="text-sm text-gray-500">
                120 Ratings & Reviews
              </span>

            </div>

            {/* Price */}
            <div className="mt-5">

              <span className="text-3xl font-bold text-slate-900">
                ₹{product.price}
              </span>

              <span className="ml-3 text-green-600 font-semibold">
                20% OFF
              </span>

            </div>

            {/* Description */}
            <div className="mt-6">

              <h3 className="font-semibold text-lg text-slate-800 mb-2">
                Description
              </h3>

              <p className="text-gray-600 leading-7">
                {product.description ||
                  "No description available for this product."}
              </p>

            </div>

            {/* ==================================
                SIZE SELECTOR
            ================================== */}
            {hasSizes && (
              <div className="mt-7">

                <div className="flex items-center justify-between mb-3">

                  <h3 className="font-semibold text-lg text-slate-800">
                    Select Size
                  </h3>

                  <button
                    type="button"
                    className="text-sm text-cyan-600 hover:underline"
                  >
                    Size Guide
                  </button>

                </div>

                <div className="flex flex-wrap gap-3">

                  {product.sizes.map((size) => (

                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setSelectedSize(size)
                      }
                      className={`
                        min-w-[60px]
                        px-5
                        py-3
                        rounded-xl
                        border-2
                        font-semibold
                        transition-all
                        ${
                          selectedSize === size
                            ? "border-cyan-500 bg-cyan-50 text-cyan-700 shadow-md"
                            : "border-slate-200 bg-white text-slate-700 hover:border-cyan-400"
                        }
                      `}
                    >
                      {size}
                    </button>

                  ))}

                </div>

                {!selectedSize && (
                  <p className="text-xs text-red-500 mt-2">
                    Please select a size
                  </p>
                )}

              </div>
            )}

            {/* ==================================
                QUANTITY
            ================================== */}
            <div className="mt-7">

              <h3 className="font-semibold text-lg text-slate-800 mb-3">
                Quantity
              </h3>

              <div className="flex items-center">

                <button
                  type="button"
                  onClick={decreaseQuantity}
                  className="
                    w-10
                    h-10
                    border
                    border-gray-300
                    rounded-l-lg
                    hover:bg-gray-100
                    text-xl
                  "
                >
                  −
                </button>

                <div
                  className="
                    w-14
                    h-10
                    border-t
                    border-b
                    border-gray-300
                    flex
                    items-center
                    justify-center
                    font-semibold
                  "
                >
                  {quantity}
                </div>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  className="
                    w-10
                    h-10
                    border
                    border-gray-300
                    rounded-r-lg
                    hover:bg-gray-100
                    text-xl
                  "
                >
                  +
                </button>

              </div>

            </div>

            {/* ==================================
                BUTTONS
            ================================== */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                type="button"
                onClick={addToCart}
                disabled={loading}
                className="
                  flex-1
                  bg-yellow-500
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-yellow-600
                  transition
                  disabled:opacity-50
                "
              >
                {loading
                  ? "Adding..."
                  : "🛒 Add to Cart"}
              </button>

              <button
                type="button"
                onClick={buyNow}
                disabled={loading}
                className="
                  flex-1
                  bg-orange-500
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-orange-600
                  transition
                  disabled:opacity-50
                "
              >
                ⚡ Buy Now
              </button>

            </div>

            {/* ==================================
                BENEFITS
            ================================== */}
            <div className="mt-8 border-t pt-6 space-y-3">

              <div className="flex items-center gap-3">
                <span className="text-green-600">✔</span>
                <span className="text-gray-600">
                  Free Delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600">✔</span>
                <span className="text-gray-600">
                  7 Days Replacement
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600">✔</span>
                <span className="text-gray-600">
                  Cash on Delivery Available
                </span>
              </div>

              {hasSizes && (
                <div className="flex items-center gap-3">
                  <span className="text-green-600">✔</span>
                  <span className="text-gray-600">
                    Multiple sizes available
                  </span>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductPage;