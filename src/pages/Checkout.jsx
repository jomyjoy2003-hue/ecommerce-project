import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [payment, setPayment] = useState("cod");
  const [upi, setUpi] = useState("");
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePhone = (e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10));
  const handlePincode = (e) => setPincode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));

  const placeOrder = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (name.trim().length < 3) newErrors.name = "Name minimum 3 letters venam";
    else if (!/^[A-Za-z ]+$/.test(name)) newErrors.name = "Name-il letters mathram";
    if (phone.length !== 10) newErrors.phone = "10 digit phone number venam";
    else if (!/^[6-9]/.test(phone)) newErrors.phone = "Phone 6,7,8,9-il thudanganam";
    if (address.trim().length < 10) newErrors.address = "Full address tharuu - minimum 10 letters";
    if (pincode.length !== 6) newErrors.pincode = "6 digit pincode venam";
    if (payment === "upi" && !/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(upi)) newErrors.upi = "Valid UPI ID venam - ex: name@okhdfc";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl shadow p-10">
          <div className="text-6xl">🎉</div>
          <h1 className="text-3xl font-black mt-4">Order Placed!</h1>
          <p className="text-gray-500 mt-2">Thanks {name}! Order confirm aayi.<br/>Payment: {payment === "cod" ? "Cash on Delivery 💵" : `UPI - ${upi} 📱`}<br/>Delivery 3-5 days-il ethum.</p>
          <button onClick={() => navigate("/")} className="mt-6 w-full bg-blue-600 text-white py-3 rounded-full font-bold">Continue Shopping →</button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) return <div className="text-center py-20"><h1 className="text-2xl font-bold">Cart empty aanu 😢</h1><button onClick={() => navigate("/")} className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold">Shop Now</button></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
      <form onSubmit={placeOrder} className="bg-white rounded-3xl shadow p-6 space-y-4" noValidate>
        <h2 className="text-2xl font-black">Delivery Details</h2>
        <div>
          <input value={name} onChange={(e) => setName(e.target.value.replace(/[^A-Za-z ]/g, ""))} placeholder="Full Name *" className={`w-full bg-gray-100 px-4 py-3 rounded-xl outline-none ${errors.name ? "ring-2 ring-red-500" : "focus:ring-2 focus:ring-blue-500"}`} />
          {errors.name && <p className="text-red-500 text-sm mt-1">❌ {errors.name}</p>}
        </div>
        <div>
          <input value={phone} onChange={handlePhone} inputMode="numeric" placeholder="Phone - 10 Digit *" className={`w-full bg-gray-100 px-4 py-3 rounded-xl outline-none ${errors.phone ? "ring-2 ring-red-500" : "focus:ring-2 focus:ring-blue-500"}`} />
          {errors.phone && <p className="text-red-500 text-sm mt-1">❌ {errors.phone}</p>}
          <p className="text-xs text-gray-400 mt-1">{phone.length}/10 digits</p>
        </div>
        <div>
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Full Address *" rows="3" className={`w-full bg-gray-100 px-4 py-3 rounded-xl outline-none ${errors.address ? "ring-2 ring-red-500" : "focus:ring-2 focus:ring-blue-500"}`} />
          {errors.address && <p className="text-red-500 text-sm mt-1">❌ {errors.address}</p>}
        </div>
        <div>
          <input value={pincode} onChange={handlePincode} inputMode="numeric" placeholder="Pincode - 6 Digit *" className={`w-full bg-gray-100 px-4 py-3 rounded-xl outline-none ${errors.pincode ? "ring-2 ring-red-500" : "focus:ring-2 focus:ring-blue-500"}`} />
          {errors.pincode && <p className="text-red-500 text-sm mt-1">❌ {errors.pincode}</p>}
        </div>

        <div className="bg-gray-50 p-4 rounded-xl space-y-3">
          <p className="font-bold">Payment Method</p>
          <label className="flex items-center gap-2 bg-white p-3 rounded-xl cursor-pointer"><input type="radio" checked={payment === "cod"} onChange={() => setPayment("cod")} /> 💵 Cash on Delivery</label>
          <label className="flex items-center gap-2 bg-white p-3 rounded-xl cursor-pointer"><input type="radio" checked={payment === "upi"} onChange={() => setPayment("upi")} /> 📱 UPI - GPay / PhonePe / Paytm</label>
          {payment === "upi" && (
            <div>
              <input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="UPI ID - ex: jomy@okhdfc" className={`w-full bg-gray-100 px-4 py-3 rounded-xl outline-none ${errors.upi ? "ring-2 ring-red-500" : ""}`} />
              {errors.upi && <p className="text-red-500 text-sm mt-1">❌ {errors.upi}</p>}
            </div>
          )}
        </div>

        <button className="w-full bg-green-600 text-white py-3.5 rounded-full font-bold text-lg hover:bg-green-700">Place Order - ₹{total}</button>
      </form>

      <div className="bg-white rounded-3xl shadow p-6 h-fit">
        <h2 className="text-xl font-black mb-4">Order Summary ({cart.length} items)</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex gap-3 py-3 border-b">
            <img src={item.image} className="w-16 h-16 object-cover rounded-xl" />
            <div className="flex-1"><p className="font-bold truncate">{item.name}</p><p className="text-sm text-gray-500">Qty: {item.qty}</p></div>
            <p className="font-bold">₹{item.price * item.qty}</p>
          </div>
        ))}
        <div className="flex justify-between mt-4 text-sm"><span>Delivery</span><span className="text-green-600 font-bold">FREE</span></div>
        <div className="flex justify-between mt-2 text-xl font-black"><span>Total</span><span>₹{total}</span></div>
      </div>
    </div>
  );
}