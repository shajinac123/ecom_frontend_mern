import { useEffect, useState } from "react";
import {BASE_URL} from "./api.js"

function UserOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/api/order`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("login")}`,
          },
        }
      );

      const data = await res.json();

      setOrders(data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-5">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl font-bold mb-6">
          My Orders
        </h1>

        <div className="space-y-4">

          {orders.map((order) =>
            order.items.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row items-center gap-5 hover:shadow-lg transition"
              >

                {/* Product Image */}
                <div className="w-32 h-32 border rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">

                  <h2 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-green-600 text-xl font-bold mt-2">
                    ₹{item.price}
                  </p>

                </div>

                {/* Status */}
                {/* Status */}
                <div className="flex items-center gap-2">

                  <span
                    className={`h-3 w-3 rounded-full ${order.orderStatus === "Delivered"
                        ? "bg-green-500"
                        : order.orderStatus === "Pending"
                          ? "bg-yellow-500"
                          : order.orderStatus === "Cancelled"
                            ? "bg-red-500"
                            : "bg-blue-500"
                      }`}
                  ></span>

                  <p className="font-medium text-gray-700">
                    {order.orderStatus}
                  </p>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default UserOrders;