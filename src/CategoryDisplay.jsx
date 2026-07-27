import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CategoryDisplay() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // 📥 Fetch categories
  const fetchdata = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/category", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchdata();
  }, []);

  // ❌ Delete
  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      const res = await fetch(
        `https://ecom-api.shajinac.online/api/category/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("login")}`,
          },
        }
      );

      if (!res.ok) throw new Error("Delete failed");

      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  // 🔍 Filter
  const filtered = categories.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Categories
        </h1>

       
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full border p-2 rounded-lg"
      />

      {/* Content */}
      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No categories found
        </p>
      ) : (
        <table className="w-full border rounded-xl overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Image</th>
              <th>Name</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr key={item._id} className="border-t hover:bg-gray-50">

                {/* Image */}
                <td className="p-3">
                  <img
                    src={item.image || "https://via.placeholder.com/50"}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>

                {/* Name */}
                <td className="font-medium">{item.name}</td>

                {/* Actions */}
                <td className="flex justify-center gap-2 py-3">
                  <Link
                    to={`/admin/category/edit/${item._id}`}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteCategory(item._id)}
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

export default CategoryDisplay;