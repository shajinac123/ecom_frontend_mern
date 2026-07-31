import React, { useState } from "react";
import CategoryList from "./CategoryList";
import {BASE_URL} from "./api.js"


export default function AddProduct() {
  const [product, setProduct] = useState({
    item: "",
    price: "",
    image: ""
  });

  const [Selected, setSelected] = useState("");

  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.item || !product.price || !product.image || !Selected) {
      alert("Please fill all fields and select category");
      return;
    }

    await fetch(`${BASE_URL}/api/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...product,
        category: Selected,
      }),
    });

    alert("Product added!");
    setProduct({
      item: "",
      price: "",
      image: ""
    });
    setSelected("");
  };

  return (
    <div>
      <div className="min-h-screen bg-gray-100">

        {/* HEADER */}
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            Admin Dashboard
          </h1>

         
        </div>

        {/* MAIN LAYOUT */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

          
    <div className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2 lg:col-start-2 max-w-md w-full mx-auto">

            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              ➕ Add New Product
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Category */}
              <div>
                <label className="text-sm text-gray-600">
                  Category
                </label>
                <div className="mt-1">
                  <CategoryList selected={Selected} setSelected={setSelected} />
                </div>
              </div>

              {/* Product Name */}
              <div>
                <label className="text-sm text-gray-600">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={product.item}
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  onChange={(e) =>
                    setProduct({ ...product, item: e.target.value })
                  }
                />
              </div>

              {/* Price */}
              <div>
                <label className="text-sm text-gray-600">
                  Price
                </label>
                <input
                  type="number"
                  placeholder="Enter price"
                  value={product.price}
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  onChange={(e) =>
                    setProduct({ ...product, price: e.target.value })
                  }
                />
              </div>

              {/* Image */}
              <div>
                <label className="text-sm text-gray-600">
                  Image URL
                </label>
                <input
                  type="text"
                  placeholder="Paste image link"
                  value={product.image}
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  onChange={(e) =>
                    setProduct({ ...product, image: e.target.value })
                  }
                />
              </div>

              {/* Preview */}
              {product.image && (
                <div className="flex justify-center">
                  <img
                    src={product.image}
                    alt="preview"
                    className="h-32 object-contain border rounded-lg"
                  />
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition active:scale-95"
              >
                Add Product
              </button>

            </form>
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="bg-white p-4 rounded-2xl shadow-md">

          
          
        </div>

      </div>
</div>
      )  }
