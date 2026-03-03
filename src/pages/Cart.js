import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:8092";

export default function Cart() {

  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  // Fetch cart
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${BASE_URL}/api/cart/all`, {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]));

  }, [navigate]);


  // Navigate to product details
  const goToProduct = (productId) => {
    navigate(`/product/${productId}`);
  };


  // UI ONLY (temporary)
  const increaseQty = (e, cartItemId) => {
    e.stopPropagation(); // prevent navigation
    setItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (e, cartItemId) => {
    e.stopPropagation(); // prevent navigation
    setItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemId
          ? {
              ...item,
              quantity: item.quantity > 1 ? item.quantity - 1 : 1
            }
          : item
      )
    );
  };

  const removeItem = (e, cartItemId) => {
    e.stopPropagation(); // prevent navigation
    setItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };


  // Total
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  return (

    <div className="pt-32 min-h-screen bg-gray-100">

      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart
        </h1>


        {items.length === 0 ? (

          <div className="bg-white p-10 rounded-xl shadow text-center">

            <h2 className="text-xl font-semibold mb-4">
              Your cart is empty
            </h2>

            <button
              onClick={() => navigate("/productList")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <div className="grid md:grid-cols-3 gap-8">


            {/* LEFT: CART ITEMS */}
            <div className="md:col-span-2 bg-white rounded-xl shadow p-6">

              {items.map(item => (

                <div
                  key={item.cartItemId}
                  onClick={() => goToProduct(item.productId)}
                  className="flex items-center justify-between border-b py-6 cursor-pointer hover:bg-gray-50 rounded-lg px-3 transition"
                >

                  <div className="flex items-center gap-6">

                    <img
                      src={`${BASE_URL}${item.imageUrls?.[0]}`}
                      className="w-24 h-24 rounded-lg object-cover"
                      alt={item.name}
                    />

                    <div>

                      <h3 className="font-semibold text-lg hover:text-blue-600">
                        {item.name}
                      </h3>

                      <p className="text-gray-500">
                        ₹ {item.price}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-2">

                        <button
                          onClick={(e) => decreaseQty(e, item.cartItemId)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          −
                        </button>

                        <span className="font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={(e) => increaseQty(e, item.cartItemId)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>

                      </div>

                    </div>

                  </div>


                  {/* Right section */}
                  <div className="text-right">

                    <p className="font-semibold mb-2">
                      ₹ {item.price * item.quantity}
                    </p>

                    <button
                      onClick={(e) => removeItem(e, item.cartItemId)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>


            {/* RIGHT: ORDER SUMMARY */}
            <div className="bg-white rounded-xl shadow p-6 h-fit">

              <h2 className="text-xl font-semibold mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>₹ {total}</span>
              </div>

              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span>₹ {total}</span>
              </div>


              <button
  onClick={() => navigate("/address")}
  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
>
  Proceed to Checkout
</button>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}