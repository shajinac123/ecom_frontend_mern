import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductPage() {
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("login");

  const fetchdata = async () => {
    try {
      let res = await fetch(`https://ecom-api.shajinac.online/api/product/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch product");
      }

      let data = await res.json();
      setProduct(data);
      setSelectedImage(data?.image || "");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchdata();
  }, [id]);

  // ✅ Add to cart via backend
  const addToCart = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      });

      if (!res.ok) throw new Error("Failed to add to cart");

      alert("Added to cart 🛒");
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Buy now
  const buyNow = async () => {
    await addToCart();
    navigate("/cart");
  };

  if (!product) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* LEFT */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {[product.image].map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                onClick={() => setSelectedImage(img)}
                className="w-16 h-16 object-contain border cursor-pointer hover:border-blue-500"
              />
            ))}
          </div>

          <div className="flex-1 flex justify-center items-center">
            <img
              src={selectedImage || product.image}
              alt={product.item}
              className="h-96 object-contain hover:scale-110 transition"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h1 className="text-2xl font-semibold">{product.item}</h1>

          <p className="text-3xl font-bold mt-4">₹{product.price}</p>

          <p className="mt-4 text-gray-600">
            {product.description || "No description available"}
          </p>

          <div className="flex gap-4 mt-6">
            <button
              className="flex-1 bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <button
              className="flex-1 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
              onClick={buyNow}
            >
              Buy Now
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <p>✔ Free Delivery</p>
            <p>✔ 7 Days Replacement</p>
            <p>✔ Cash on Delivery Available</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductPage;