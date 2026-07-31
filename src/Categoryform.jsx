import { useState } from "react";
import {BASE_URL} from "./api.js"


function Categoryform() {

  const [category, SetCategory] = useState({ name: "", image: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category.name || !category.image) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/category`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
      });

      if (res.ok) {
        alert("Category added!");
        SetCategory({ name: "", image: "" });
      } else {
        alert("Error adding category");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Add Category
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category Name */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Category Name
            </label>
            <input
              type="text"
              placeholder="Enter category name"
              value={category.name}
              onChange={(e) =>
                SetCategory({ ...category, name: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Image */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Category Image URL
            </label>
            <input
              type="text"
              placeholder="Paste image URL"
              value={category.image}
              onChange={(e) =>
                SetCategory({ ...category, image: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition"
          >
            Add Category
          </button>

        </form>
          

      </div>
    </div>
  );
}

export default Categoryform;