import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import products from "../data/products.json";
import { useCart } from "../context/CartContext";

const banners = [
  { id: 1, title: "BIG DIWALI SALE", subtitle: "Up to 70% OFF on Electronics", offer: "Use Code: SHOP70", bg: "from-blue-600 via-purple-600 to-pink-500", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
  { id: 2, title: "FASHION FEST", subtitle: "Buy 2 Get 1 Free on Fashion", offer: "Use Code: FASHION", bg: "from-orange-500 via-red-500 to-pink-600", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 3, title: "SMART WATCH DAY", subtitle: "Starting at Just ₹2,999", offer: "Free Delivery", bg: "from-emerald-500 via-teal-600 to-blue-600", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
];

export default function Home() {
  const { addToCart } = useCart();
  const [slide, setSlide] = useState(0);
  const [addedId, setAddedId] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = searchParams.get("category");
  const search = searchParams.get("search") || "";

  let filteredProducts = products;

  if (category) {
    filteredProducts = category === "offer"
      ? products.filter((p) => p.oldPrice - p.price > 1000)
      : products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    );
  }

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % banners.length), 3000);
    return () => clearInterval(t);
  }, []);

  const handleAdd = (p) => {
    addToCart(p);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1000);
  };

  const handleBuyNow = (p) => {
    addToCart(p);
    navigate("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="relative overflow-hidden rounded-3xl shadow-2xl h-[280px] md:h-[360px]">
        {banners.map((b, i) => (
          <div key={b.id} className={`absolute inset-0 bg-gradient-to-r ${b.bg} transition-all duration-700 ${i === slide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"}`}>
            <div className="flex h-full items-center px-6 md:px-12">
              <div className="text-white flex-1">
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">{b.offer}</span>
                <h1 className="text-4xl md:text-6xl font-black mt-4 leading-tight">{b.title}</h1>
                <p className="text-lg md:text-xl mt-2 opacity-90">{b.subtitle}</p>
                <button className="mt-6 bg-white text-gray-900 px-7 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition">Shop Now →</button>
              </div>
              <img src={b.img} className="hidden md:block w-[380px] h-[260px] object-cover rounded-2xl shadow-2xl rotate-2" />
            </div>
          </div>
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} className={`h-2.5 rounded-full transition-all ${i === slide ? "w-8 bg-white" : "w-2.5 bg-white/50"}`} />
          ))}
        </div>
      </div>

      {(category || search) && (
        <div className="mt-4 bg-blue-600 text-white px-4 py-3 rounded-2xl flex justify-between items-center">
          <span className="font-bold">Showing: {search ? `🔍 "${search}"` : category === "offer" ? "⚡ Flash Sale" : category} - {filteredProducts.length} products found</span>
          <Link to="/" className="bg-white text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold">Clear ✖️</Link>
        </div>
      )}

      <div className="flex justify-between items-end mt-8 mb-6">
        <div>
          <h2 className="text-3xl font-black">{search ? `Results for "${search}"` : category ? category : "Trending Now"}</h2>
          <p className="text-gray-500">Handpicked deals for you</p>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow">
          <p className="text-2xl font-bold">😢 No products found</p>
          <Link to="/" className="inline-block mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold">Show All Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow hover:shadow-2xl overflow-hidden group hover:-translate-y-2 transition-all">
              <Link to={`/product/${p.id}`} className="relative block overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition duration-500" />
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{Math.round((1 - p.price / p.oldPrice) * 100)}% OFF</span>
                <span className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-full text-xs font-bold">⭐ {p.rating}</span>
              </Link>
              <div className="p-4">
                <p className="text-[11px] uppercase text-blue-600 font-bold">{p.category}</p>
                <h3 className="font-bold truncate">{p.name}</h3>
                <p className="mt-1"><span className="text-xl font-black">₹{p.price}</span> <span className="line-through text-sm text-gray-400">₹{p.oldPrice}</span></p>
                <button onClick={() => handleAdd(p)} className={`mt-3 w-full py-2.5 rounded-full font-bold ${addedId === p.id ? "bg-green-500 text-white" : "bg-gray-900 text-white hover:bg-blue-600"}`}>
                  {addedId === p.id ? "✓ Added!" : "Add to Cart"}
                </button>
                <button onClick={() => handleBuyNow(p)} className="mt-2 w-full py-2.5 rounded-full font-bold bg-orange-500 text-white hover:bg-orange-600">
                  ⚡ Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}