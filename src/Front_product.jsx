import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Front_Product() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/products");

      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();

      setProducts(data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const addToCart = async (product) => {
    const token = localStorage.getItem("login");

    if (!token) {
      alert("Please login to add items to cart.");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          _id: product._id,
          price: product.price,
          quantity: 1,
        }),
      });

      if (!res.ok) throw new Error("Failed to add to cart");

      alert("Added to cart 🛒");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen px-6 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white border rounded-xl hover:shadow-lg transition-all duration-300 p-3"
          >
            {/* Image */}
            <div className="h-44 flex items-center justify-center">
              <img
                src={product.image || "https://via.placeholder.com/150"}
                alt={product.name}
                className="h-full object-contain hover:scale-105 transition"
              />
            </div>

            {/* Name */}
            <Link to={`/product/${product._id}`}>
              <p className="text-sm mt-3 text-gray-700 line-clamp-2 hover:text-cyan-600 font-medium">
                {product.name || product.item}
              </p>
            </Link>

            {/* Price */}
            <div className="mt-2 flex items-center gap-2">
              <span className="text-lg font-bold text-black">
                ₹{product.price}
              </span>

              <span className="text-xs text-green-600 font-semibold">
                20% OFF
              </span>
            </div>

            {/* Button */}
            <button
              onClick={() => addToCart(product)}
              className="w-full mt-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 font-semibold hover:opacity-90 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}