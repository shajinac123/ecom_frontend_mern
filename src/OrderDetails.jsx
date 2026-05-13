import { useLocation, useNavigate } from "react-router-dom";

function OrderDetails() {

  const { state } = useLocation();

  const navigate = useNavigate();

  const order = state?.order;

  if (!order) {
    return (
      <div className="p-10 text-center">
        No Order Found
      </div>
    );
  }

  const total = order.items.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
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

            <div className="border rounded-xl p-5">

              <h2 className="font-bold text-xl mb-4">
                Shipping Address
              </h2>

              <div className="space-y-2 text-gray-700">

                <p>
                  <strong>Name:</strong>{" "}
                  {order.shippingAddress?.fullName}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {order.shippingAddress?.phone}
                </p>

                <p>
                  <strong>Address:</strong>{" "}
                  {order.shippingAddress?.address}
                </p>

                <p>
                  <strong>City:</strong>{" "}
                  {order.shippingAddress?.city}
                </p>

                <p>
                  <strong>State:</strong>{" "}
                  {order.shippingAddress?.state}
                </p>

                <p>
                  <strong>Pincode:</strong>{" "}
                  {order.shippingAddress?.pincode}
                </p>

              </div>

            </div>

            <div className="border rounded-xl p-5">

              <h2 className="font-bold text-xl mb-4">
                Order Info
              </h2>

              <div className="space-y-2 text-gray-700">

                <p>
                  <strong>Order ID:</strong>{" "}
                  {order._id}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {order.paymentMethod}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="bg-yellow-400 px-3 py-1 rounded-full text-sm">
                    {order.status || "Pending"}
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

              {order.items.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-5 border rounded-xl p-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-contain"
                  />

                  <div className="flex-1">

                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <div className="font-bold text-lg">
                    ₹{item.price * item.quantity}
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
          <div className="flex gap-4">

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

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderDetails;