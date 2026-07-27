import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function CategoryPage() {
  const [product, setProduct] = useState([]);
  const { id } = useParams();

  const token = localStorage.getItem("login");

  const fetchdata = async () => {
    try {
      let res = await fetch(`https://ecom-api.shajinac.online/api/category/${id}`);
      let data = await res.json();
      setProduct(data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchdata();
  }, [id]);

  // ✅ Add to cart (backend)
  const addToCart = async (item) => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/cart", {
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

      if (!res.ok) throw new Error("Failed to add");

      alert("Item added to cart 🛒");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Category: {id}
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {product.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >
            {/* Image */}
            <div className="h-40 flex justify-center items-center mb-4">
              <img
                src={item.image}
                alt={item.item}
                className="h-full object-contain"
              />
            </div>

            {/* Name */}
            <h2 className="text-lg font-semibold text-gray-700 truncate">
              <Link to={`/product/${item._id}`}>
                {item.item}
              </Link>
            </h2>

            {/* Price */}
            <p className="text-green-600 font-bold text-lg mt-2">
              ₹{item.price}
            </p>

            {/* Button */}
            <button
              className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default CategoryPage;