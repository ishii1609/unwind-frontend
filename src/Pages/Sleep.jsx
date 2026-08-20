import { useState, useEffect } from "react";
import API from "../api/axios";
import bg from '../assets/glitter.png'
const QUALITY_OPTIONS = ["poor", "average", "good"];

function Sleep() {
  const [entries, setEntries] = useState([]);
  const [sleepTime, setSleepTime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [quality, setQuality] = useState("");
  const [error, setError] = useState("");

  const fetchEntries = async () => {
    try {
      const res = await API.get("/sleep/");
      setEntries(res.data);
    } catch (err) {
      console.error("Failed to load sleep entries", err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/sleep/", { sleepTime, wakeTime, quality });
      setSleepTime("");
      setWakeTime("");
      setQuality("");
      fetchEntries(); // list refresh karo naye entry ke saath
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const formatDuration = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  return (
    
    <div className="  min-h-screen bg-stone-900 px-6 py-10 "
    style={{ backgroundImage: `url(${bg})` }}
    >
     
    
    
      <div className="mx-auto max-w-xl relative z-10">
        <h1 className="font-serif italic text-4xl text-stone-100 text-center mb-1">
          Rest well
        </h1>
        <p className="text-center text-sm text-stone-100 font-light mb-10">
          Track your sleep, understand your rest
        </p>

        {/* Entry form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-black/30  backdrop-blur-md border border-white/10 px-8 py-8 shadow-sm mb-10"
        >
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="text-xs text-stone-300  font-light mb-1 block">
                Sleep time
              </label>
              <input
                type="time"
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                required
                className="w-full rounded-full bg-amber-50 px-4 py-2.5 text-sm text-stone-700 outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-stone-300 font-light mb-1 block">
                Wake time
              </label>
              <input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                required
                className="w-full rounded-full bg-amber-50 px-4 py-2.5 text-sm text-stone-700 outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>
          </div>

          <label className="text-xs text-stone-300 font-light mb-2 block">
            How was your sleep?
          </label>
          <div className="flex gap-2 mb-6">
            {QUALITY_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setQuality(option)}
                className={`flex-1 rounded-full py-2 text-sm capitalize transition ${
                  quality === option
                    ? "bg-[#D4AF37] text-stone-900"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {error && (
            <p className="text-center text-xs text-red-500 mb-4">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-stone-200 py-3 text-sm font-medium text-stone-700 hover:bg-[#D4AF37] transition"
          >
            Log Sleep
          </button>
        </form>

        {/* Past entries */}
        <div className="flex flex-col gap-3">
          {entries.map((entry) => (
            <div
              key={entry._id}
              className="flex items-center justify-between rounded-2xl bg-white px-6 py-4"
            >
              <div>
                <p className="text-sm text-stone-900">
                  {entry.sleepTime} → {entry.wakeTime}
                </p>
                <p className="text-xs text-stone-900 font-light">
                  {new Date(entry.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-stone-900">
                  {formatDuration(entry.duration)}
                </p>
                <p className="text-xs font-light capitalize text-stone-900">
                  {entry.quality}
                </p>
              </div>
            </div>
          ))}

          {entries.length === 0 && (
            <p className="text-center text-l text-stone-400 font-light">
              No sleep entries yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Sleep;