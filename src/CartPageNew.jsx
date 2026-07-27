import { Navigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function CartPageNew() {
  const token = localStorage.getItem("login");
  const [cart, setCart] = useState([]);

  // Fetch cart
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("https://ecom-api.shajinac.online/api/cart", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        
    const data = await res.json();
    setCart(Array.isArray(data.items) ? data.items : []);
  } catch (err) {
    console.log("Error fetching cart:", err);
    setCart([]);
  }
};

if (token) fetchCart();

      }, [token]);

  // Increase qty 
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product?._id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  // Decrease qty 
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product?._id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // REMOVE FUNCTION 
  const remove = async (productId) => {
    try {
      const res = await fetch(
        `https://ecom-api.shajinac.online/api/cart/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      if (!res.ok) throw new Error("Failed to delete");

    
      setCart((prev) =>
        prev.filter((item) => item.product?._id !== productId)
      );
    } catch (err) {
      console.log("Remove error:", err);
    }


  };

  const total = cart.reduce(
    (acc, item) =>
      acc + (item.product?.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <>
      {token ? (<div className="p-6 grid grid-cols-3 gap-6"> <div className="col-span-2"> <h2 className="text-xl font-bold mb-4">
        My Cart ({cart.length}) </h2>


        {cart.length === 0 && (
          <p className="text-gray-500">Cart is empty 🛒</p>
        )}

        {cart.map((item) => (
          <div
            key={item.product?._id}
            className="bg-white p-4 mb-4 rounded shadow flex gap-4"
          >
            <img
              src={item.product?.image || "https://via.placeholder.com/100"}
              className="w-28 h-28 object-contain"
              alt=""
            />

            <div className="flex-1">
              <h3 className="font-semibold text-lg">
                {item.product?.item}
              </h3>

              <p className="text-blue-600 font-bold text-lg">
                ₹ {item.product?.price}
              </p>

              <div className="flex items-center gap-3 mt-2">
                <button onClick={() => decreaseQty(item.product?._id)}>
                  -
                </button>

                <span>{item.quantity || 1}</span>

                <button onClick={() => increaseQty(item.product?._id)}>
                  +
                </button>
              </div>

              <button
                className="text-red-500 mt-2"
                onClick={() => remove(item.product?._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

        <div className="bg-white p-4 rounded shadow h-fit">
          <h3 className="font-semibold border-b pb-2 mb-3">
            PRICE DETAILS
          </h3>

          <div className="flex justify-between mb-2">
            <span>Price ({cart.length} items)</span>
            <span>₹ {total}</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹ {total}</span>
          </div>

          <Link
            to="/placeOrder"
            className="block text-center bg-orange-500 text-white w-full py-2 mt-4 rounded"
          >
            PLACE ORDER
          </Link>
        </div>
      </div>
      ) : (
        <Navigate to="/login" />
      )}
    </>


  );
}

export default CartPageNew;
