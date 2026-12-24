import { useEffect, useRef, useState } from "react";
import "./App.css";


const experiences = {
  family: {
    emoji: "🎄",
    title: "To My Wonderful Family",
    message:
      "This Christmas, I'm grateful for the love, support, and memories we share. May our home always be filled with happiness, peace, and blessings. Merry Christmas! ❤️",
  },
  love: {
    emoji: "❤️",
    title: "A Special Gift for You",
    message:
      "Of all the beautiful things this Christmas brings, having you in my life is one of the greatest gifts. Wishing you a Christmas filled with love, warmth, and beautiful moments. ❤️",
  },
  friend: {
    emoji: "🎉",
    title: "Merry Christmas, Legend!",
    message:
      "Another Christmas, another year of surviving life's bugs! 😂 May your happiness have unlimited storage and your blessings never return a 404 error. 🎁",
  },
};

function App() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name")?.trim().slice(0, 40) || "Special One";
  const requestedType = params.get("type") || "family";
  const type = Object.hasOwn(experiences, requestedType)
    ? requestedType
    : "family";

  const experience = experiences[type];

  const [stage, setStage] = useState("boot");
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const audioRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);

  function openGift() {
  if (opening) return;

  setOpening(true);

  setTimeout(() => {
    setStage("reveal");
    setOpening(false);
  }, 2500);
}

  async function toggleMusic() {
  const audio = audioRef.current;

  if (!audio) {
    console.error("Audio element not found!");
    return;
  }

  if (audio.paused) {
    try {
      audio.volume = 0.5;

      await audio.play();

      setMusicPlaying(true);

      console.log("✅ Christmas music is playing!");
    } catch (error) {
      console.error("❌ Audio playback failed:", error);
      setMusicPlaying(false);

      alert(`Music error: ${error.message}`);
    }
  } else {
    audio.pause();
    setMusicPlaying(false);

    console.log("⏸️ Music paused");
  }
}

  useEffect(() => {
    if (stage !== "boot") return;

    const timer = setInterval(() => {
      setProgress((current) => Math.min(current + 5, 100));
    }, 80);

    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "boot" || progress < 100) return;

    const timer = setTimeout(() => setStage("welcome"), 700);
    return () => clearTimeout(timer);
  }, [progress, stage]);

  async function startExperience() {
  const audio = audioRef.current;

  if (audio && audio.paused) {
    try {
      audio.volume = 0.5;
      await audio.play();
      setMusicPlaying(true);
    } catch (error) {
      console.error("Music could not start:", error);
    }
  }

  setStage("gift");
}

  return (
    <main className={`app theme-${type}`}>
      <div className="snow" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 8) * -1}s`,
              animationDuration: `${5 + (index % 5)}s`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
      <div className={`magic-particles particles-${type}`} aria-hidden="true">
        {Array.from({ length: 22 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 43) % 100}%`,
              animationDelay: `${(index % 9) * -0.7}s`,
              animationDuration: `${4 + (index % 5)}s`,
            }}
          >
            {type === "love" ? "❤️" : type === "family" ? "✨" : "🎊"}
          </span>
        ))}
      </div>
      <audio
        ref={audioRef}
        src="/audio/christmas.mp3"
        loop
        preload="none"
      />

      <button
        type="button"
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={musicPlaying ? "Pause music" : "Play Christmas music"}
        aria-pressed={musicPlaying}
      >
        {musicPlaying ? "🔊" : "🔇"}
      </button>

      {stage === "boot" && (
        <section className="card terminal">
          <p className="terminal-label">PHORITECH SYSTEM v1.0</p>
          <h1>Christmas.exe</h1>
          <p>&gt; Initializing Christmas magic...</p>
          <p>&gt; Loading personalized experience...</p>
          <p>&gt; Preparing surprise for {name}...</p>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>{progress === 100 ? "ACCESS GRANTED 🎄" : `${progress}%`}</p>
        </section>
      )}

      {stage === "welcome" && (
        <section className="card">
          <div className="big-emoji">{experience.emoji}</div>
          <p className="eyebrow">A little Christmas magic for you</p>
          <h1>Merry Christmas, {name}!</h1>
          <p>
            Someone has prepared something special just for you.
          </p>
          <button onClick={startExperience}>
            Discover Your Surprise ✨
          </button>
        </section>
      )}

      {stage === "gift" && (
        <section className="card">
          <p className="eyebrow">A gift made with love</p>
          <h1>Hey, {name}!</h1>
          <p>This one is for you. Tap the present to open it.</p>

      <button
        className={`gift-button ${opening ? "opening" : ""}`}
        onClick={openGift}
        disabled={opening}
        aria-label="Open your Christmas present"
      >
        🎁
      </button>

          <p className="hint">Go on, open it! ✨</p>
        </section>
      )}

      {stage === "reveal" && (
        <section className="card reveal">
          <div className="big-emoji">{experience.emoji}</div>
          <p className="eyebrow">Your Christmas message</p>
          <h1>{experience.title}</h1>
          <h2>Dear {name},</h2>
          <p className="letter">{experience.message}</p>
          <p className="christmas-wish">
            🎄 Merry Christmas & Happy New Year! ✨
          </p>

          <button onClick={() => setStage("finalGift")}>
            ✨ One Last Christmas Surprise 🎁
          </button>
        </section>
      )}
      {stage === "finalGift" && (
        <section className="card final-gift">
          <p className="eyebrow">One final surprise</p>

          <h1>Wait, {name}... ❤️</h1>

          <p>
            Before you go, there's one more little gift
            waiting for you.
          </p>

          <button
            className="gift-button"
            onClick={() => setStage("finale")}
            aria-label="Open your final Christmas surprise"
          >
            🎁
          </button>

          <p className="hint">Tap to reveal the magic ✨</p>
        </section>
      )}
      {stage === "finale" && (
        <section className="card finale-card">

          <div className="fireworks" aria-hidden="true">
            {Array.from({ length: 30 }, (_, index) => (
              <span
                key={index}
                style={{
                  "--angle": `${index * 12}deg`,
                  "--delay": `${(index % 5) * 0.2}s`,
                }}
              >
                ✨
              </span>
            ))}
          </div>

          <div className="finale-content">
            <div className="big-emoji">
              {experience.emoji}
            </div>

            <p className="eyebrow">
              A Christmas Wish Just for You
            </p>

            <h1 className="finale-title">
              MERRY CHRISTMAS!
            </h1>

            <h2>{name} ❤️</h2>

            <p className="finale-message">
              {type === "love"
                ? "You make life a little more beautiful. May this Christmas bring you all the love, happiness, and wonderful moments you deserve. ❤️"
                : type === "family"
                ? "Family is one of life's greatest blessings. Thank you for the love, laughter, and memories. Wishing you endless joy and peace this Christmas. 🎄"
                : "May your Christmas be full of laughter, good vibes, amazing memories, and absolutely zero bugs! 😂🎉"}
            </p>

            <div className="finale-signature">
              Made with ❤️ especially for you
              <br />
              <strong>PhoriTech</strong>
              <br />
              <small>Build • Code • Innovate</small>
            </div>

            <button onClick={() => setStage("welcome")}>
              Relive the Magic ↻
            </button>
          </div>
        </section>
      )}

      <footer>
        Made with ❤️ by <strong>PhoriTech</strong>
        <br />
        <small>Build • Code • Innovate</small>
      </footer>
    </main>
  );
}

export default App;