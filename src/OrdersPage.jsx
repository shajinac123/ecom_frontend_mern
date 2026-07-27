import { useEffect, useState } from "react";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [refresh,SetRefresh]=useState(true)

  const fetchOrders = async () => {
    try {
      const res = await fetch("https://ecom-api.shajinac.online/api/order", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch");
      }

      console.log(data);

      if (Array.isArray(data)) {
        setOrders(data);
      } else if (Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }

    } catch (err) {
      console.log("Order fetch error:", err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  //Update Status
  const updateStatus = async (id, status) => {

  try {

    const res = await fetch(
      `https://ecom-api.shajinac.online/api/order/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${localStorage.getItem("login")}`,
        },

        body: JSON.stringify({ status }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    console.log("Updated:", data);

  
    setOrders((prev) =>
      prev.map((order) =>
        order._id === id
          ? { ...order, status }
          : order
      )
    );


    SetRefresh(!refresh)

  } catch (err) {

    console.log("Status update failed:", err.message);

  }
};



  useEffect(() => {
    fetchOrders();
  }, [refresh]);

  return (
    <div className="min-h-screen bg-[#f1f3f6] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* PAGE TITLE */}
        <h1 className="text-3xl font-bold mb-6">
          My Orders
        </h1>

        {/* LOADING */}
        {loading ? (
          <div className="bg-white p-10 rounded-2xl shadow text-center">
            Loading Orders...
          </div>
        ) : orders.length === 0 ? (

          /* EMPTY */
          <div className="bg-white p-10 rounded-2xl shadow text-center">
            No Orders Found
          </div>

        ) : (

          /* ORDERS */
          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-2xl shadow overflow-hidden"
              >

                {/* TOP HEADER */}
                <div className="bg-blue-600 text-white p-5 flex flex-col md:flex-row justify-between">

                  <div>
                    <p className="text-sm opacity-80">
                      Order ID
                    </p>

                    <h2 className="font-semibold text-lg break-all">
                      {order._id}
                    </h2>
                  </div>

                  <div className="flex flex-col md:items-end gap-3 mt-4 md:mt-0">

                    {/* PAYMENT */}
                    <div>
                      <p className="text-sm opacity-80">
                        Payment Method
                      </p>

                      <h2 className="font-semibold text-lg">
                        {order.paymentMethod || "COD"}
                      </h2>
                    </div>

                    {/* ORDER STATUS */}
                    {/* ORDER STATUS */}
                    <div>

                      <p className="text-sm opacity-80 mb-1">
                        Order Status

                       
                      </p>

                      <select
                        value={order?.orderStatus || "Pending"}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                        className={`px-4 py-2 rounded-lg font-semibold outline-none
      ${order.status === "Pending"
                            ? "bg-yellow-400 text-black"
                            : order.status === "Processing"
                              ? "bg-blue-500 text-white"
                              : order.status === "Shipped"
                                ? "bg-purple-500 text-white"
                                : "bg-green-500 text-white"
                          }`}
                      >


                        
                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Processing">
                          Processing
                        </option>

                        <option value="Shipped">
                          Shipped
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                      </select>

                    </div>

                  </div>
                </div>

                {/* CONTENT */}
                <div className="grid lg:grid-cols-3 gap-6 p-6">

                  {/* SHIPPING ADDRESS */}
                  <div className="border rounded-xl p-5 bg-gray-50">

                    <h3 className="text-xl font-semibold mb-4">
                      Shipping Address
                    </h3>

                    <div className="space-y-2 text-sm">

                      <p>
                        <span className="font-semibold">
                          Name:
                        </span>{" "}
                        {order.shippingAddress?.fullName || "N/A"}
                      </p>

                      <p>
                        <span className="font-semibold">
                          Phone:
                        </span>{" "}
                        {order.shippingAddress?.phone || "N/A"}
                      </p>

                      <p>
                        <span className="font-semibold">
                          Address:
                        </span>{" "}
                        {order.shippingAddress?.address || "N/A"}
                      </p>

                      <p>
                        <span className="font-semibold">
                          City:
                        </span>{" "}
                        {order.shippingAddress?.city || "N/A"}
                      </p>

                      <p>
                        <span className="font-semibold">
                          State:
                        </span>{" "}
                        {order.shippingAddress?.state || "N/A"}
                      </p>

                      <p>
                        <span className="font-semibold">
                          Pincode:
                        </span>{" "}
                        {order.shippingAddress?.pincode || "N/A"}
                      </p>

                    </div>
                  </div>

                  {/* PRODUCTS */}
                  <div className="lg:col-span-2 border rounded-xl p-5">

                    <h3 className="text-xl font-semibold mb-5">
                      Ordered Products
                    </h3>

                    <div className="space-y-4">

                      {order.items?.length > 0 ? (
                        order.items.map((item, index) => (

                          <div
                            key={index}
                            className="flex flex-col md:flex-row items-center gap-5 border rounded-lg p-4 hover:shadow transition"
                          >

                            {/* IMAGE */}
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-24 h-24 object-contain"
                            />

                            {/* INFO */}
                            <div className="flex-1 text-center md:text-left">

                              <h2 className="font-semibold text-lg">
                                {item.name}
                              </h2>

                              <p className="text-gray-500 mt-1">
                                Quantity: {item.quantity}
                              </p>

                              <p className="text-green-600 font-bold text-lg mt-2">
                                ₹{item.price}
                              </p>

                            </div>

                            {/* TOTAL */}
                            <div className="text-right">

                              <p className="text-sm text-gray-500">
                                Total
                              </p>

                              <h2 className="font-bold text-xl">
                                ₹{item.price * item.quantity}
                              </h2>

                            </div>

                          </div>

                        ))
                      ) : (
                        <p className="text-gray-500">
                          No Products
                        </p>
                      )}

                    </div>

                    {/* GRAND TOTAL */}
                    <div className="border-t mt-6 pt-5 flex justify-between items-center">

                      <h2 className="text-xl font-bold">
                        Grand Total
                      </h2>

                      <h2 className="text-2xl font-bold text-blue-600">
                        ₹
                        {order.items?.reduce(
                          (acc, item) =>
                            acc + item.price * item.quantity,
                          0
                        ) || 0}
                      </h2>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}

export default OrdersPage;