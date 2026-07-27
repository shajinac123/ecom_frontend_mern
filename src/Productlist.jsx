import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Fetch products
  const fetchProducts = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/products", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ❌ Delete product
  const deleteProduct = async (id) => {
    try {
      await fetch(`https://ecom-api.shajinac.online/api/product/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Products
        </h1>

        
      </div>

      {/* Loading */}
      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No products found
        </p>
      ) : (
        <table className="w-full border rounded-xl overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Image</th>
              <th>Name</th>
              <th>Price</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  <img
                    src={p.image || "https://via.placeholder.com/50"}
                    alt={p.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>

                <td className="font-medium">
                  {p.name || p.item}
                </td>

                <td className="text-green-600 font-semibold">
                  ₹{p.price}
                </td>

                <td className="flex gap-2 justify-center py-3">
                  <Link
                    to={`/admin/products/edit/${p._id}`}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductList;