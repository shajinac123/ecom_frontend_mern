import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Front_Product() {
  const token = localStorage.getItem("login");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://54.196.231.231:5000/api/products", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        });

        if (!res.ok) throw new Error("Failed to fetch products");

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchProducts();
  }, [token]);

  //  Add to cart 
  const addToCart = async (product) => {
    try {
      const res = await fetch("http://54.196.231.231:5000/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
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
          className="bg-white border hover:shadow-md transition p-3"
        >
          {/* Image */}
          <div className="h-40 flex items-center justify-center">
            <img
              src={product.image || "https://via.placeholder.com/150"}
              alt={product.name}
              className="h-full object-contain"
            />
          </div>

          {/* Name */}
          <Link to={`/product/${product._id}`}>
            <p className="text-sm mt-2 text-gray-700 line-clamp-2 hover:text-blue-600">
              {product.name || product.item}
            </p>
          </Link>

          {/* Price + Discount */}
          <div className="mt-1">
            <span className="text-base font-bold text-black">
              ₹{product.price}
            </span>
            <span className="text-green-600 text-xs ml-2">
              20% off
            </span>
          </div>

          {/* Add to Cart */}
          <button
            onClick={() => addToCart(product)}
            className="w-full mt-2 bg-yellow-400 hover:bg-yellow-500 text-black py-1 text-sm font-medium"
          >
            Add to Cart
          </button>
        </div>
      ))}

    </div>

  </div>
)
}