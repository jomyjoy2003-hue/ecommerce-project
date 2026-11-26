import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("orders") || "[]");
    // Login cheytha user-nte orders mathram
    const mine = user ? all.filter(o => o.userEmail === user.email) : [];
    setOrders(mine.reverse());
  }, []);

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center px-4">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold mb-2">Login cheyyu</h2>
        <p className="text-gray-500 mb-6">Order history kanuvan Login venam</p>
        <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold">Login</Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center px-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Orders onnum illa</h2>
        <p className="text-gray-500 mb-6">Nee innum onnum order cheythittilla</p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold">Shop Now →</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black mb-4">📦 My Orders ({orders.length})</h1>

      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-2xl shadow p-4 mb-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="font-bold">Order #{order.id}</p>
              <p className="text-sm text-gray-500">{order.date} • {order.items.length} items</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
              {order.status}
            </span>
          </div>

          <div className="space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <img src={item.image} className="w-12 h-12 object-cover rounded-lg" alt="" />
                <div className="flex-1">
                  <p className="font-semibold text-sm line-clamp-1">{item.name || item.title}</p>
                  <p className="text-xs text-gray-500">Qty: {item.qty} × ₹{item.price}</p>
                </div>
                <p className="font-bold">₹{item.price * item.qty}</p>
              </div>
            ))}
          </div>

          <div className="border-t mt-3 pt-3 flex justify-between">
            <div className="text-sm text-gray-500">
              <p>📍 {order.address}</p>
              <p>📞 {order.phone} • 💳 {order.payment}</p>
            </div>
            <p className="font-black text-lg">Total: ₹{order.total}</p>
          </div>
        </div>
      ))}
    </div>
  );
}