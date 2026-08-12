import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import bgImage from "../assets/white_flowers.jpg";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");//taki agr screen p purana error dikh rh h vo htt jaye 

    try {
      await API.post("/auth/login", formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center flex items-center justify-center px-6"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-white/40" />

      <div className="relative z-10 w-full max-w-sm rounded-3xl bg-white/70 backdrop-blur-md px-8 py-10 shadow-lg">
        <h1 className="font-serif italic text-3xl text-stone-800 text-center mb-1">
          Welcome back
        </h1>
        <p className="text-center text-sm text-stone-500 font-light mb-8">
          Take a breath, you're home
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
          />

          {error && (
            <p className="text-center text-xs text-red-500">{error}</p>
          )}

          <button
            type="submit"
            className="mt-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white hover:bg-stone-700 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500 font-light">
          New here?{" "}
          <Link to="/signup" className="text-stone-800 underline underline-offset-4">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;