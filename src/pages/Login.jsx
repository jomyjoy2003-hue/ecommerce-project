import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(true);
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // --- VALIDATION RULES ---
  const validateField = (name, value, all = form) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name venam";
        if (value.trim().length < 3) return "Name minimum 3 letters venam";
        if (!/^[A-Za-z ]+$/.test(value)) return "Name-il letters mathram";
        return "";
      case "phone":
        if (!value) return "Phone number venam";
        if (!/^[0-9]{10}$/.test(value)) return "10 digit venam";
        if (!/^[6-9]/.test(value)) return "Phone 6,7,8,9 il thudanganam";
        return "";
      case "email":
        if (!value) return "Email venam";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Correct email venam - ex: name@gmail.com";
        return "";
      case "password":
        if (!value) return "Password venam";
        if (value.length < 8) return "Password minimum 8 letters venam";
        if (!/[A-Z]/.test(value)) return "Oru CAPITAL letter venam (A-Z)";
        if (!/[a-z]/.test(value)) return "Oru small letter venam (a-z)";
        if (!/[0-9]/.test(value)) return "Oru number venam (0-9)";
        if (!/[!@#$%^&*]/.test(value)) return "Oru symbol venam (!@#...)";
        return "";
      case "confirm":
        if (!value) return "Confirm Password venam";
        if (value !== all.password) return "Password match aakunnilla!";
        return "";
      default: return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    if (name === "name") val = value.replace(/[^A-Za-z ]/g, "");
    if (name === "phone") val = value.replace(/[^0-9]/g, "").slice(0, 10);
    const newForm = { ...form, [name]: val };
    setForm(newForm);
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, val, newForm) });
    setSubmitError("");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const getPasswordStrength = () => {
    const p = form.password;
    if (!p) return { label: "", color: "", width: "0%" };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[a-z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[!@#$%^&*]/.test(p)) score++;
    if (score <= 2) return { label: "Weak ❌", color: "bg-red-500", width: "33%" };
    if (score <= 4) return { label: "Medium ⚠️", color: "bg-yellow-500", width: "66%" };
    return { label: "Strong ✅", color: "bg-green-500", width: "100%" };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = isSignup ? ["name", "phone", "email", "password", "confirm"] : ["phone", "password"];
    const newErrors = {};
    fields.forEach((f) => { newErrors[f] = validateField(f, form[f]); });
    setErrors(newErrors);
    setTouched({ name: true, phone: true, email: true, password: true, confirm: true });

    if (Object.values(newErrors).some((err) => err)) {
      setSubmitError("Thazhe ulla errors thiruthu 👇");
      return;
    }

    if (isSignup) {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (users.find((u) => u.phone === form.phone)) { setSubmitError("Ithu phone vechu already account undu! Login cheyyu"); return; }
      if (users.find((u) => u.email === form.email)) { setSubmitError("Ithu email vechu already account undu!"); return; }
      const newUser = { name: form.name, phone: form.phone, email: form.email, password: form.password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("user", JSON.stringify(newUser));
      alert(`Welcome ${form.name}! Account create aayi 🎉`);
      navigate("/");
    } else {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const found = users.find((u) => u.phone === form.phone && u.password === form.password);
      if (!found) { setSubmitError("Phone / Password thappaanu! Account illenkil Create Account cheyyu"); return; }
      localStorage.setItem("user", JSON.stringify(found));
      alert(`Welcome back ${found.name}! 👋`);
      navigate("/");
    }
  };

  const strength = getPasswordStrength();
  const inputClass = (field) => `w-full px-4 py-3 rounded-xl outline-none border-2 ${touched[field] && errors[field] ? "bg-red-50 border-red-400" : touched[field] && !errors[field] && form[field] ? "bg-green-50 border-green-400" : "bg-gray-100 border-transparent focus:ring-2 focus:ring-blue-500"}`;

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-black text-center">{isSignup ? "Create Account 🎉" : "Welcome Back 👋"}</h1>
        <p className="text-gray-500 text-center mt-1">{isSignup ? "Account thudangi shopping thudangu" : "Login cheythu shopping thudangu"}</p>

        <div className="flex bg-gray-100 rounded-full p-1 mt-6">
          <button onClick={() => { setIsSignup(true); setErrors({}); setSubmitError(""); }} className={`flex-1 py-2.5 rounded-full font-bold ${isSignup ? "bg-blue-600 text-white shadow" : "text-gray-600"}`}>Create Account</button>
          <button onClick={() => { setIsSignup(false); setErrors({}); setSubmitError(""); }} className={`flex-1 py-2.5 rounded-full font-bold ${!isSignup ? "bg-blue-600 text-white shadow" : "text-gray-600"}`}>Login</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6" noValidate>
          {isSignup && (
            <div>
              <input name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} placeholder="Full Name *" className={inputClass("name")} />
              {touched.name && errors.name ? <p className="text-red-500 text-xs mt-1">❌ {errors.name}</p> : touched.name && form.name && <p className="text-green-600 text-xs mt-1">✅ Correct!</p>}
            </div>
          )}
          <div>
            <input name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur} inputMode="numeric" placeholder="Phone - 10 Digit *" className={inputClass("phone")} />
            <p className="text-xs text-gray-400 mt-1">{form.phone.length}/10 digits</p>
            {touched.phone && errors.phone ? <p className="text-red-500 text-xs mt-1">❌ {errors.phone}</p> : touched.phone && form.phone && <p className="text-green-600 text-xs mt-1">✅ Correct!</p>}
          </div>
          {isSignup && (
            <div>
              <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} type="email" placeholder="Email Address *" className={inputClass("email")} />
              {touched.email && errors.email ? <p className="text-red-500 text-xs mt-1">❌ {errors.email}</p> : touched.email && form.email && <p className="text-green-600 text-xs mt-1">✅ Correct!</p>}
            </div>
          )}
          <div>
            <div className="relative">
              <input name="password" value={form.password} onChange={handleChange} onBlur={handleBlur} type={showPass ? "text" : "password"} placeholder="Password *" className={inputClass("password")} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3 text-sm">{showPass ? "🙈" : "👁️"}</button>
            </div>
            {form.password && (
              <div className="mt-2"><div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className={`h-full ${strength.color} transition-all`} style={{ width: strength.width }}></div></div><p className="text-xs mt-1">{strength.label}</p></div>
            )}
            {touched.password && errors.password ? <p className="text-red-500 text-xs mt-1">❌ {errors.password}</p> : touched.password && form.password && <p className="text-green-600 text-xs mt-1">✅ Strong Password!</p>}
          </div>
          {isSignup && (
            <div>
              <div className="relative">
                <input name="confirm" value={form.confirm} onChange={handleChange} onBlur={handleBlur} type={showConfirm ? "text" : "password"} placeholder="Confirm Password *" className={inputClass("confirm")} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-3 text-sm">{showConfirm ? "🙈" : "👁️"}</button>
              </div>
              {touched.confirm && errors.confirm ? <p className="text-red-500 text-xs mt-1">❌ {errors.confirm}</p> : touched.confirm && form.confirm && <p className="text-green-600 text-xs mt-1">✅ Password Match Aayi!</p>}
            </div>
          )}
          {submitError && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-xl font-bold">❌ {submitError}</p>}
          <button className="w-full bg-blue-600 text-white py-3.5 rounded-full font-bold hover:bg-blue-700">{isSignup ? "Create Account →" : "Login →"}</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          {isSignup ? "Already account undo? " : "Account illa? "}
          <button onClick={() => setIsSignup(!isSignup)} className="text-blue-600 font-bold">{isSignup ? "Login" : "Create Account"}</button>
        </p>
        <p className="text-center text-sm mt-2"><Link to="/" className="text-gray-400">Skip - Shop Now →</Link></p>
      </div>
    </div>
  );
}