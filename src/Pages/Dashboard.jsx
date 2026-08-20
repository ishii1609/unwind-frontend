import { Link } from "react-router-dom";
import bg from '../assets/pinkbg.png'
const FEATURES = [
  {
    title: "Meditate",
    description: "Breathe, relax, and find a few quiet minutes for yourself",
    to: "/meditation",
    emoji: "🌙",
  },
  {
    title: "Journal",
    description: "Write down what's on your mind, one thought at a time",
    to: "/journal",
    emoji: "📝",
  },
  {
    title: "Sleep",
    description: "Track your rest and understand your nights better",
    to: "/sleep",
    emoji: "✨",
  },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-stone-100 px-6 py-12 md:py-24 bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${bg})`  }}
    >
      <div className="mx-auto max-w-2xl md:max-w-4xl">
        <h1 className="font-serif italic text-4xl md:text-5xl text-stone-800 text-center mb-1 md:mb-2">
          Welcome back
        </h1>
        <p className="text-center text-sm md:text-base text-stone-900 font-light mb-12 md:mb-16">
          Take a moment for yourself today
        </p>

        <div className="grid gap-5 md:gap-6 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <Link
              key={feature.to}
              to={feature.to}
              className="flex flex-col items-center text-center rounded-3xl bg-white px-6 py-10 md:px-8 md:py-14 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-3xl md:text-4xl mb-4 md:mb-5">{feature.emoji}</span>
              <p className="font-serif text-lg md:text-xl text-stone-800 mb-1 md:mb-2">
                {feature.title}
              </p>
              <p className="text-xs md:text-sm text-stone-400 font-light leading-relaxed">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;