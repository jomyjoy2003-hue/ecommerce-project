import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const update = () => {
      const saved = localStorage.getItem("user");
      setUser(saved ? JSON.parse(saved) : null);
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.reduce((t, i) => t + (i.qty || 1), 0));
    };
    update();
    const interval = setInterval(update, 500);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/?search=${search}`);
    else navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50">
      {/* MAIN NAVBAR */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="text-2xl font-black text-blue-600 whitespace-nowrap">
            🛍️ MyShop
          </Link>

          {/* SEARCH - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4 items-center bg-gray-100 rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products... 🔍"
              className="flex-1 bg-transparent px-5 py-2.5 outline-none"
            />
            <button type="submit" className="bg-blue-600 text-white px-5 py-2.5 font-bold hover:bg-blue-700">Search</button>
          </form>

          {/* Right */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/" className="hidden sm:block font-semibold hover:text-blue-600">Home</Link>

            <Link to="/cart" className="relative font-semibold hover:text-blue-600 whitespace-nowrap">
              🛒 Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:block bg-green-100 text-green-700 px-3 py-2 rounded-full font-bold text-sm">👋 Hi, {user.name?.split(" ")[0]}</span>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-red-600">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-blue-700 shadow whitespace-nowrap">
                Login
              </Link>
            )}
          </div>
        </div>

        {/* SEARCH - Mobile */}
        <form onSubmit={handleSearch} className="md:hidden px-4 pb-3 flex bg-gray-100 mx-4 mb-3 rounded-full overflow-hidden">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products... 🔍" className="flex-1 bg-transparent px-3 py-2.5 outline-none" />
          <button type="submit" className="text-blue-600 font-bold px-2">Search</button>
        </form>
      </nav>

      {/* CATEGORY BAR */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-6 overflow-x-auto text-sm font-semibold whitespace-nowrap">
          <Link to="/" className="hover:text-yellow-300">All Products</Link>
          <Link to="/?category=Electronics" className="hover:text-yellow-300">Electronics</Link>
          <Link to="/?category=Fashion" className="hover:text-yellow-300">Fashion</Link>
          <Link to="/?category=Home" className="hover:text-yellow-300">Home</Link>
          <Link to="/?category=Beauty" className="hover:text-yellow-300">Beauty</Link>
          <Link to="/cart" className="hover:text-yellow-300">🛒 My Cart</Link>
        </div>
      </div>
    </header>
  );
}