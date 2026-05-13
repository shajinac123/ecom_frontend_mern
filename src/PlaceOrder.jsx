import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PlaceOrder() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "COD",
  });

  useEffect(() => {
    fetchCartProducts();
  }, []);


  const navigate = useNavigate()

  // ✅ FIXED FETCH
  const fetchCartProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      const data = await res.json();

      console.log("----------", data)

      if (Array.isArray(data.items)) {
        const mapped = data.items
          .filter((item) => item?.product?._id)
          .map((item) => ({
            productId: item.product._id,
            name: item.product.item || "No name",
            price: item.product.price || 0,
            image: item.product.image || "",
            quantity: item.quantity || 1,
          }));

        setProducts(mapped);


        console.log(mapped)
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.log("Cart fetch error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ HANDLE CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ TOTAL
  const total = products.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ✅ SUBMIT (MATCHES YOUR BACKEND)
  const handleSubmit = async () => {
    if (products.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!form.fullName || !form.phone || !form.address) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const orderItems = products.map((item) => ({
        product: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      console.log("Sending items:", orderItems);

      const res = await fetch("http://localhost:5000/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
        body: JSON.stringify({
          shippingAddress: {
            fullName: form.fullName,
            phone: form.phone,
            address: form.address,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
          },
          paymentMethod: form.paymentMethod,
          items: orderItems,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Order failed");
        return;
      }

      alert("Order placed successfully!");
      navigate("/orderDetails", {
        state: {
          order: data.order,
        },
      });

      console.log(data);
    } catch (err) {
      console.log("Order error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* 🧾 Shipping Form */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h1 className="text-2xl font-bold mb-4">Shipping Details</h1>

          <div className="space-y-4">
            <input name="fullName" placeholder="Full Name" onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="phone" placeholder="Phone" onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="address" placeholder="Address" onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="city" placeholder="City" onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="state" placeholder="State" onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="pincode" placeholder="Pincode" onChange={handleChange} className="w-full border p-2 rounded" />

            <select name="paymentMethod" onChange={handleChange} className="w-full border p-2 rounded">
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
            </select>
          </div>
        </div>

        {/* 🛒 Order Summary */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {loading ? (
            <p>Loading...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No items in cart</p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {products.map((item, index) => (
                <div key={index} className="flex justify-between border-b pb-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 border-t pt-4 font-bold flex justify-between">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}

export default PlaceOrder;