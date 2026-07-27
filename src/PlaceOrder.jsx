import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import { Cashfree } from "cashfree-dropjs";

import { load } from "@cashfreepayments/cashfree-js";

function PlaceOrder() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "ONLINE",
  });

  // FETCH CART PRODUCTS
  useEffect(() => {
    fetchCartProducts();
  }, []);

  const fetchCartProducts = async () => {
    try {
      const res = await fetch(
        "https://ecom-api.shajinac.online/api/cart",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("login")}`,
          },
        }
      );

      const data = await res.json();

      if (Array.isArray(data.items)) {
        const mappedProducts = data.items
          .filter((item) => item?.product?._id)
          .map((item) => ({
            productId: item.product._id,
            name: item.product.item || "No name",
            price: item.product.price || 0,
            image: item.product.image || "",
            quantity: item.quantity || 1,
          }));

        setProducts(mappedProducts);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("FETCH CART ERROR:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // TOTAL
  const total = products.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // PLACE ORDER
  const handleSubmit = async () => {
    if (placingOrder) return;

    if (products.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (
      !form.fullName ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setPlacingOrder(true);

      // ORDER ITEMS
      const orderItems = products.map((item) => ({
        product: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      // CREATE ORDER API
      const res = await fetch(
        "https://ecom-api.shajinac.online/api/order",
        {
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

            paymentMethod: "UPI",

            items: orderItems,
          }),
        }
      );

      const data = await res.json();

      console.log("ORDER RESPONSE:", data);

      if (!res.ok) {
        alert(data.message || "Order failed");
        return;
      }

      // IMPORTANT
      if (!data.payment_session_id) {
        alert("Payment session id missing");
        return;
      }

      // INITIALIZE CASHFREE
      const cashfree = await load({
  mode: "sandbox",
});

      // CHECKOUT OPTIONS
      const checkoutOptions = {
        paymentSessionId: data.payment_session_id,

        redirectTarget: "_self",
      };

      console.log("OPENING CASHFREE CHECKOUT");

      // OPEN HOSTED CHECKOUT
      await cashfree.checkout(checkoutOptions);

    } catch (error) {
      console.log("PAYMENT ERROR:", error);
      alert("Something went wrong");
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* SHIPPING FORM */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h1 className="text-2xl font-bold mb-4">
            Shipping Details
          </h1>

          <div className="space-y-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={form.pincode}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          {loading ? (
            <p>Loading...</p>
          ) : products.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <div className="space-y-3">

              {products.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between border-b pb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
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
            disabled={placingOrder}
            className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl"
          >
            {placingOrder
              ? "Processing..."
              : "Pay Now"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;