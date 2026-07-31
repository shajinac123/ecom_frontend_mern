
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

function OrderDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const orderId = searchParams.get("order_id");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setError("Order ID not found in URL");
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching Order ID:", orderId);

        const response = await axios.get(
          `http://localhost:5000/api/order/${orderId}`
        );

        console.log("Order response:", response.data);

        // Handles both:
        // { success: true, order: {...} }
        // and
        // { _id: "...", items: [...] }
        const fetchedOrder =
          response.data?.order || response.data?.data || response.data;

        setOrder(fetchedOrder);
      } catch (err) {
        console.error("Error fetching order:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load order details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-md w-full">

          <h1 className="text-2xl font-bold text-red-600 mb-3">
            Order Not Found
          </h1>

          <p className="text-gray-600 mb-6">
            {error || "No order details available."}
          </p>

          <button
            onClick={() => navigate("/orders")}
            className="bg-gray-800 text-white px-6 py-3 rounded-xl hover:bg-black"
          >
            View Orders
          </button>

        </div>
      </div>
    );
  }

  const total = (order.items || []).reduce(
    (acc, item) =>
      acc + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow overflow-hidden">

        {/* SUCCESS HEADER */}
        <div className="bg-green-600 text-white p-8 text-center">

          <h1 className="text-3xl font-bold">
            Order Placed Successfully 🎉
          </h1>

          <p className="mt-2 opacity-90">
            Thank you for your purchase
          </p>

        </div>

        {/* ORDER DETAILS */}
        <div className="p-6 space-y-8">

          {/* ORDER INFO */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* SHIPPING ADDRESS */}
            <div className="border rounded-xl p-5">

              <h2 className="font-bold text-xl mb-4">
                Shipping Address
              </h2>

              <div className="space-y-2 text-gray-700">

                <p>
                  <strong>Name:</strong>{" "}
                  {order.shippingAddress?.fullName || "-"}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {order.shippingAddress?.phone || "-"}
                </p>

                <p>
                  <strong>Address:</strong>{" "}
                  {order.shippingAddress?.address || "-"}
                </p>

                <p>
                  <strong>City:</strong>{" "}
                  {order.shippingAddress?.city || "-"}
                </p>

                <p>
                  <strong>State:</strong>{" "}
                  {order.shippingAddress?.state || "-"}
                </p>

                <p>
                  <strong>Pincode:</strong>{" "}
                  {order.shippingAddress?.pincode || "-"}
                </p>

              </div>

            </div>

            {/* ORDER INFO */}
            <div className="border rounded-xl p-5">

              <h2 className="font-bold text-xl mb-4">
                Order Info
              </h2>

              <div className="space-y-3 text-gray-700">

                <p className="break-all">
                  <strong>Order ID:</strong>{" "}
                  {order._id}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {order.paymentMethod || "-"}
                </p>

                <p>
                  <strong>Payment Status:</strong>{" "}
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {order.paymentStatus || "Pending"}
                  </span>
                </p>

                <p>
                  <strong>Order Status:</strong>{" "}
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                    {order.orderStatus ||
                      order.status ||
                      "Pending"}
                  </span>
                </p>

              </div>

            </div>

          </div>

          {/* PRODUCTS */}
          <div>

            <h2 className="text-2xl font-bold mb-5">
              Ordered Products
            </h2>

            <div className="space-y-4">

              {(order.items || []).map((item, index) => (

                <div
                  key={item._id || index}
                  className="flex items-center gap-5 border rounded-xl p-4"
                >

                  {/* PRODUCT IMAGE */}
                  <img
                    src={
                      item.image ||
                      item.productId?.image ||
                      "/placeholder.png"
                    }
                    alt={
                      item.name ||
                      item.productId?.name ||
                      "Product"
                    }
                    className="w-24 h-24 object-contain rounded-lg"
                  />

                  {/* PRODUCT DETAILS */}
                  <div className="flex-1">

                    <h2 className="font-semibold text-lg">
                      {item.name ||
                        item.productId?.name ||
                        "Product"}
                    </h2>

                    <p className="text-gray-500">
                      Quantity: {item.quantity || 0}
                    </p>

                    <p className="text-gray-500">
                      Price: ₹{item.price || 0}
                    </p>

                  </div>

                  {/* ITEM TOTAL */}
                  <div className="font-bold text-lg">
                    ₹
                    {Number(item.price || 0) *
                      Number(item.quantity || 0)}
                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* TOTAL */}
          <div className="border-t pt-5 flex justify-between items-center">

            <h2 className="text-2xl font-bold">
              Grand Total
            </h2>

            <h2 className="text-3xl font-bold text-green-600">
              ₹{total}
            </h2>

          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 flex-wrap">

            <button
              onClick={() => window.print()}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Print Invoice
            </button>

            <button
              onClick={() => navigate("/orders")}
              className="bg-gray-800 text-white px-6 py-3 rounded-xl hover:bg-black"
            >
              View Orders
            </button>

            <button
              onClick={() => navigate("/")}
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
            >
              Continue Shopping
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderDetails;

