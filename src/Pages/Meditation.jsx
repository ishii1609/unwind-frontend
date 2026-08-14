import { useState, useEffect, useRef } from "react";
import API from "../api/axios";
import bg from '../assets/lotus.png'
import bg2 from '../assets/lotus2.jpg'
import bg3 from '../assets/lotus3.png'

const PHASES = [
  { label: "Inhale", duration: 4000 },
  { label: "Hold", duration: 3000 },
  { label: "Exhale", duration: 4000 },
];

function Meditation() {
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState(null); // "silent" | "audio" | null
  const [phaseIndex, setPhaseIndex] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        const res = await API.get("/medi/fetch");
        setTracks(res.data.medi);
      } catch (err) {
        console.error("Failed to load tracks", err);
      }
    }; 
    fetchTracks();
  }, []);

  // Breathing cycle — chalega jab bhi koi mode active ho
  useEffect(() => {
    if (!mode) return;

    const timer = setTimeout(() => {
      setPhaseIndex((prev) => (prev + 1) % PHASES.length);
    }, PHASES[phaseIndex].duration);

    return () => clearTimeout(timer);
  }, [phaseIndex, mode]);

  const startSilent = () => {
    setMode("silent");
    setPhaseIndex(0);
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
  };

  const startWithAudio = (track) => {
    setMode("audio");
    setCurrentTrack(track);
    setPhaseIndex(0);
    setIsPlaying(true);
  };

  const stopSession = () => {
    setMode(null);
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
  };

  useEffect(() => {
    if (mode === "audio" && currentTrack && audioRef.current) {
      audioRef.current.play().catch((err) => console.error(err));
    }
  }, [currentTrack, mode]);

  const currentPhase = PHASES[phaseIndex];

  // ── Active breathing session screen ──
  if (mode) {
    return (
      <div  
      className="realtive  bg-cover bg-center min-h-screen bg-stone-900 flex flex-col items-center justify-center px-6" 
       style={{ backgroundImage: `url(${bg3})` }}
       >
        <div className="relative w-[240px]  h-[240px] flex items-center justify-center">
        <div
          
          className=" absolute rounded-full bg-black/10 flex items-center justify-center transition-all ease-in-out"
          style={{
            width: currentPhase.label === "Exhale" ? "140px" : "220px",
            height: currentPhase.label === "Exhale" ? "140px" : "220px",
            transitionDuration: `${currentPhase.duration}ms`,
          }}
        >
          <div
            className="rounded-full bg-black/20 flex items-center justify-center transition-all ease-in-out"
            style={{
              width: currentPhase.label === "Exhale" ? "90px" : "160px",
              height: currentPhase.label === "Exhale" ? "90px" : "160px",
              transitionDuration: `${currentPhase.duration}ms`,
            }}
          >
            <span className="font-serif italic text-2xl text-black-500">
              {currentPhase.label}
            </span>
            </div>
          </div>
        </div>

        {mode === "audio" && currentTrack && (
          <p className="mt-10 text-sm text-black/60 font-light">
            {currentTrack.title}
          </p>
        )}

        <button
          onClick={stopSession}
          className="mt-10 rounded-full border border-black/30 px-6 py-2 text-sm text-black/80 hover:bg-black/10 transition"
        >
          End Session
        </button>

        {mode === "audio" && currentTrack && (
          <audio
            ref={audioRef}
            src={currentTrack.uri}
            onEnded={() => setIsPlaying(false)}
          />
        )}
      </div>
    );
  }

  // ── Track selection screen ──
  return (
    <div className="min-h-screen bg-stone-50 px-6 py-10"
    style={{ backgroundImage: `url(${bg})` }}>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-serif italic text-4xl text-stone-800 text-center mb-1">
          Find your calm
        </h1>
        <p className="text-center text-sm text-stone-500 font-light mb-8">
          Choose how you'd like to breathe
        </p>

        {/* Silent mode button */}
        <button
          onClick={startSilent}
          className="w-full mb-8 rounded-2xl bg-stone-900 text-white px-6 py-4 text-sm font-medium hover:bg-stone-700 transition"
        >
          Start Silent Breathing
        </button>

        <p className="text-xs text-stone-400 font-light mb-3 uppercase tracking-wide">
          Or breathe with music
        </p>

        <div className="flex flex-col gap-3">
          {tracks.map((track) => (
            <button
              key={track._id}
              onClick={() => startWithAudio(track)}
              className="flex items-center justify-between rounded-2xl bg-white px-6 py-4 text-left text-stone-700 hover:bg-stone-100 transition"
            >
              <div>
                <p className="font-medium">{track.title}</p>
                <p className="text-xs font-light capitalize text-stone-400">
                  {track.description}
                </p>
              </div>
              <span className="text-xs font-light">
               {
                track.duration
               }
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Meditation;