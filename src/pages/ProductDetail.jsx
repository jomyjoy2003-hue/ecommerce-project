import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import products from "../data/products.json";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) return <div className="text-center py-20 text-2xl font-bold">Product not found 😢 <Link to="/" className="text-blue-600">Go Home</Link></div>;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const handleBuy = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="text-blue-600 font-bold">← Back to Home</Link>
      <div className="grid md:grid-cols-2 gap-8 mt-4 bg-white rounded-3xl shadow p-6">
        <img src={product.image} className="w-full h-[400px] object-cover rounded-2xl" />
        <div>
          <p className="text-blue-600 font-bold uppercase text-sm">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-black mt-2">{product.name}</h1>
          <p className="mt-2">⭐ {product.rating} | 1,200+ ratings</p>
          <p className="mt-4"><span className="text-4xl font-black">₹{product.price}</span> <span className="line-through text-gray-400 text-xl">₹{product.oldPrice}</span> <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold ml-2">-{Math.round((1 - product.price / product.oldPrice) * 100)}% OFF</span></p>
          <p className="text-gray-500 mt-4">Free Delivery • Cash on Delivery Available • 7 Days Return</p>
          <div className="flex flex-col gap-3 mt-6">
            <button onClick={handleAdd} className={`w-full py-3.5 rounded-full font-bold text-lg ${added ? "bg-green-500 text-white" : "bg-gray-900 text-white hover:bg-blue-600"}`}>{added ? "✓ Added!" : "Add to Cart"}</button>
            <button onClick={handleBuy} className="w-full py-3.5 rounded-full font-bold text-lg bg-orange-500 text-white hover:bg-orange-600">⚡ Buy Now</button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-black mb-4">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="bg-white rounded-2xl shadow overflow-hidden">
                <img src={p.image} className="w-full h-40 object-cover" />
                <div className="p-3"><p className="font-bold truncate">{p.name}</p><p className="font-black">₹{p.price}</p></div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}