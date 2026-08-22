import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Compass, MapPin, RotateCcw, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DESTINATION_QUESTIONS,
  computeDestination,
  VIBE_LABELS,
  type Destination,
} from "@/data/destinationQuizData";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

type Screen = "landing" | "quiz" | "result";

const WhereToTravelQuiz = () => {
  const [screen, setScreen] = useState<Screen>("landing");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Destination | null>(null);

  const start = () => {
    setAnswers([]);
    setCurrent(0);
    setResult(null);
    setScreen("quiz");
  };

  const answer = (tags: string[]) => {
    const next = [...answers, tags.join(",")];
    setAnswers(next);
    if (next.length === DESTINATION_QUESTIONS.length) {
      setResult(computeDestination(next));
      setScreen("result");
    } else {
      setCurrent(current + 1);
    }
  };

  const topVibes = result
    ? result.tags.slice(0, 2).map((tag) => VIBE_LABELS[tag] ?? tag)
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-background">
      <Helmet>
        <title>Where Should I Travel? Take the Quiz | Goofly</title>
        <meta
          name="description"
          content="Take the free where should I travel quiz: answer 5 quick vibe questions and get a hidden-gem destination matched to your travel personality."
        />
        <link rel="canonical" href="https://goofly.io/where-to-travel-quiz" />
        <meta property="og:title" content="Where Should I Travel? Take the Quiz | Goofly" />
        <meta
          property="og:description"
          content="Answer 5 quick vibe questions and get a hidden-gem destination matched to your travel personality."
        />
        <meta property="og:url" content="https://goofly.io/where-to-travel-quiz" />
        <meta property="og:image" content="https://goofly.io/og-image.png" />
      </Helmet>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-md mx-auto flex items-center justify-between h-14 px-4">
          <Link to="/" aria-label="Go back to home">
            <img src={gooflyLogo} alt="Goofly" className="h-8 rounded-lg" />
          </Link>
          {screen === "quiz" && (
            <span className="text-sm font-semibold text-muted-foreground">
              {current + 1} / {DESTINATION_QUESTIONS.length}
            </span>
          )}
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-10">
        {screen === "landing" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-bold">
              <Compass className="w-4 h-4 text-primary" />
              Free 1-minute quiz
            </div>
            <h1 className="text-4xl font-bold font-display leading-tight">
              Where should I travel?
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Answer 5 quick questions about your travel vibe and we'll match you with a
              hidden-gem destination — no crowds, no clichés, just places that speak to
              your soul.
            </p>
            <button
              onClick={start}
              className="w-full py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              Find my destination →
            </button>
            <p className="text-sm text-muted-foreground">
              Want to go deeper?{" "}
              <Link to="/quiz" className="text-primary font-semibold underline">
                Take the 16-type travel personality test
              </Link>
            </p>
          </motion.div>
        )}

        {screen === "quiz" && (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${(current / DESTINATION_QUESTIONS.length) * 100}%` }}
              />
            </div>
            <h2 className="text-2xl font-bold font-display leading-snug">
              {DESTINATION_QUESTIONS[current].question}
            </h2>
            <div className="space-y-3">
              {DESTINATION_QUESTIONS[current].options.map((option) => (
                <button
                  key={option.label}
                  onClick={() => answer(option.tags)}
                  className="w-full text-left p-4 rounded-2xl border-2 border-border bg-card font-semibold hover:border-primary hover:bg-primary/5 active:scale-[0.98] transition-all"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {screen === "result" && result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="text-center">
              <p className="text-sm font-bold text-primary uppercase tracking-wide flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Your sidetrack match
              </p>
            </div>
            <div className="rounded-3xl border-2 border-secondary bg-card/60 backdrop-blur-md p-8 text-center space-y-4 shadow-xl">
              <div className="text-6xl">{result.emoji}</div>
              <div>
                <h2 className="text-3xl font-bold font-display">{result.name}</h2>
                <p className="text-muted-foreground font-semibold flex items-center justify-center gap-1 mt-1">
                  <MapPin className="w-4 h-4" /> {result.country}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {topVibes.map((vibe) => (
                  <span
                    key={vibe}
                    className="px-3 py-1 rounded-full bg-secondary/20 text-sm font-bold"
                  >
                    Matched for: {vibe}
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">{result.blurb}</p>
            </div>

            <a
              href="/#waitlist-cta"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              Join the Founding Crew <ArrowRight className="w-5 h-5" />
            </a>
            <p className="text-center text-sm text-muted-foreground">
              Goofly finds places like this based on your mood — launching Summer 2026.
            </p>
            <button
              onClick={start}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full border-2 border-border font-bold hover:bg-muted active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" /> Retake quiz
            </button>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default WhereToTravelQuiz;
