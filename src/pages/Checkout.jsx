import { useParams, useNavigate } from "react-router-dom";

const ORDER_URL = "http://localhost:8092"; // your order service port

export default function Checkout() {
  const { addressId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId"); // must exist
  const totalAmount = parseFloat(localStorage.getItem("cartTotal") || "0"); // example

  const placeOrder = () => {
    if (!userId || !addressId || !totalAmount) {
      alert("Missing data to place order");
      return;
    }

    fetch(`${ORDER_URL}/api/orders/place?userId=${userId}&addressId=${addressId}&totalAmount=${totalAmount}`, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => {
        if (!res.ok) throw new Error("Order failed");
        return res.json();
      })
      .then(() => {
        alert("Order Placed Successfully!");
        navigate("/orders");
      })
      .catch(err => {
        console.error(err);
        alert("Failed to place order");
      });
  };

  return (
    <div className="pt-32 min-h-screen bg-gray-100">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-6">Confirm Your Order</h1>
        <p className="mb-6">
          Delivery Address ID: <b>{addressId}</b>
        </p>
        <button
          onClick={placeOrder}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}