import { Link } from "react-router-dom";
import bgImage from "../assets/candle_book.jpg";

function Landing() {
  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 flex flex-col items-center">
        <span className="mb-6 rounded-full bg-white/80 px-4 py-1 text-s tracking-wide text-stone-700">
          Take a moment for yourself 🌙❤️
        </span>

        <h1 className="max-w-xl font-serif text-5xl md:text-6xl italic text-white drop-shadow-md leading-tight">
          Unwind, gently.
        </h1>

       
<p className="mt-5 max-w-md text-white/90 drop-shadow-2xl text-base md:text-lg font-light font-sans leading-relaxed">
A quiet space to meditate, journal, and rest.
</p>
        <div className="mt-9 flex items-center gap-4">
          <Link
            to="/signup"
            className="rounded-full bg-white px-7 py-2.5 text-sm font-medium text-stone-900 hover:bg-stone-100 transition"
          >
            Sign Up
          </Link>
          <Link
            to="/login"
            className="rounded-full border border-white/70 px-7 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;