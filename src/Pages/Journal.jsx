import { useState, useEffect } from "react";
import API from "../api/axios";
import bg from '../assets/journal_bg.png'
const MOODS = [
  { value: "happy", emoji: "😊" },
  { value: "calm", emoji: "😌" },
  { value: "sad", emoji: "😔" },
  { value: "anxious", emoji: "😟" },
  { value: "angry", emoji: "😠" },
  { value: "neutral", emoji: "😐" },
];

function Journal() {
  const [entries, setEntries] = useState([]);
  const [mood, setMood] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  const fetchEntries = async () => {
    try {
      const res = await API.get("/journal");
      setEntries(res.data);
    } catch (err) {
      console.error("Failed to load journal entries", err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/journal", { mood, title, body });
      setMood("");
      setTitle("");
      setBody("");
      fetchEntries();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/journal/${id}`);
      fetchEntries();
    } catch (err) {
      console.error("Failed to delete entry", err);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 bg-contain px-6 py-10 "
    style={{ backgroundImage: `url(${bg})`  }}
    
    >
      <div className="mx-auto max-w-xl">
        <h1 className="font-serif italic text-4xl text-stone-800 text-center mb-1">
          Your journal
        </h1>
        <p className="text-center text-sm text-stone-900 font-light mb-10">
          A quiet place for your thoughts
        </p>

        {/* Entry form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-transparent px-8 py-8 shadow-sm mb-10"
        >
          <label className="text-xs text-stone-400 font-light mb-2 block">
            How are you feeling?
          </label>
          <div className="flex justify-between mb-6">
            {MOODS.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMood(m.value)}
                className={`flex h-12 w-12 items-center justify-center rounded-full text-xl transition ${
                  mood === m.value
                    ? "bg-stone-900 scale-110"
                    : "bg-stone-100 hover:bg-stone-200"
                }`}
              >
                {m.emoji}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full mb-3 rounded-full bg-stone-100 px-5 py-2.5 text-base text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
          />

          <textarea
            placeholder="What's on your mind?"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={4}
            className="w-full mb-4 rounded-2xl bg-stone-100 px-5 py-3 text-base text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300 resize-none"
          />

          {error && (
            <p className="text-center text-xs text-red-500 mb-4">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-stone-900 py-3 text-sm font-medium text-white hover:bg-stone-700 transition"
          >
            Save Entry
          </button>
        </form>

        {/* Past entries */}
        <div className="flex flex-col gap-3 pb-10">
          {entries.map((entry) => {
            const moodEmoji = MOODS.find((m) => m.value === entry.mood)?.emoji;
            return (
              <div
                key={entry._id}
                className="rounded-2xl bg-white px-6 py-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-stone-800">
                      {moodEmoji} {entry.title}
                    </p>
                    <p className="text-xs text-stone-400 font-light mt-1">
                      {new Date(entry.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(entry._id)}
                    className="text-xs text-stone-400 hover:text-red-500 transition"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-3 text-sm text-stone-600 font-medium leading-relaxed">
                  {entry.body}
                </p>
              </div>
            );
          })}

          {entries.length === 0 && (
            <p className="text-center text-sm text-stone-400 font-light">
              No journal entries yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Journal;