import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [product, setProduct] = useState({
    item: "",
    price: "",
    image: "",
    category: "",
  });

  // Fetch categories
  const fetchCategories = async () => {
    let res = await fetch("https://ecom-api.shajinac.online/api/category");
    let data = await res.json();
    setCategories(data);
  };

  //  Fetch product
  const fetchProduct = async () => {
    let res = await fetch(`https://ecom-api.shajinac.online/api/product/${id}`);
    let data = await res.json();

    setProduct({
      item: data.item || "",
      price: data.price || "",
      image: data.image || "",
      category: data.category?._id || "",
    });
  };

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, [id]);

  //FIX: update product directly
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //  Update product
  const handleUpdate = async (e) => {
    e.preventDefault();

    let res = await fetch(`https://ecom-api.shajinac.online/api/product/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...product,
        price: Number(product.price),
      }),
    });

    if (res.ok) {
      alert("Product updated ✅");
      navigate("/admin/product");
    } else {
      let data = await res.json();
      console.error(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Edit Product</h2>

        <input
          type="text"
          name="item"
          value={product.item}
          onChange={handleChange}
          placeholder="Item name"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="image"
          value={product.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full p-2 border rounded-lg"
        />

        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;