import React, { useMemo, useState } from "react";

export default function App() {
  const teams = {
    Argentina: {
      emoji: "🇦🇷",
      title: "ARGENTINA",
      subtitle: "Wear your team. Hear the moment.",
      colors: ["#8fd3ff", "#ffffff", "#8fd3ff"],
      voiceLang: "es-ES",
      chants: [
        "Vamos Argentina!",
        "Tonight is our night!",
        "We never stop believing!",
        "GOOOOL!!!",
        "Win or lose, siempre juntos."
      ],
      emotion: {
        hype: "Tonight we fight with heart!",
        nervous: "Stay calm. One goal changes everything.",
        celebrate: "GOOOL! This is our night!"
      },
      nextMatch: "Argentina vs Brazil · 8:00 PM"
    },
    USA: {
      emoji: "🇺🇸",
      title: "USA",
      subtitle: "Tap to support your team.",
      colors: ["#1f3c88", "#ffffff", "#d62828"],
      voiceLang: "en-US",
      chants: [
        "USA! USA! USA!",
        "This is our moment!",
        "We fight together tonight!",
        "Let's go!",
        "Still proud. Always USA."
      ],
      emotion: {
        hype: "Tonight we stand together!",
        nervous: "Breathe. We are still in this.",
        celebrate: "Yes! That's how we do it!"
      },
      nextMatch: "USA vs Argentina · 9:00 PM"
    },
    Brazil: {
      emoji: "🇧🇷",
      title: "BRAZIL",
      subtitle: "Feel the crowd. Feel the match.",
      colors: ["#1b8f3a", "#f7d046", "#1b8f3a"],
      voiceLang: "pt-BR",
      chants: [
        "Vamos Brasil!",
        "Feel the game!",
        "We are unstoppable!",
        "This match is ours!",
        "Feel the rhythm of victory!"
      ],
      emotion: {
        hype: "Feel the rhythm, feel the win!",
        nervous: "Keep believing. The match can turn anytime.",
        celebrate: "Vamos! That is football magic!"
      },
      nextMatch: "Brazil vs USA · 7:30 PM"
    }
  };

  const [team, setTeam] = useState("Argentina");
  const [text, setText] = useState(teams.Argentina.chants[0]);
  const [prediction, setPrediction] = useState("");
  const [status, setStatus] = useState("Tap your bracelet and feel the game.");

  const current = useMemo(() => teams[team], [team]);

  function speak(message) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(message);
    utter.lang = current.voiceLang;
    utter.rate = 0.98;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  }

  function randomText() {
    const list = current.chants;
    const t = list[Math.floor(Math.random() * list.length)];
    setText(t);
    setStatus("New chant loaded.");
    speak(t);
  }

  function changeTeam(nextTeam) {
    setTeam(nextTeam);
    setText(teams[nextTeam].chants[0]);
    setPrediction("");
    setStatus(`${nextTeam} selected.`);
  }

  function setEmotion(type) {
    const line = current.emotion[type];
    setText(line);
    setStatus(`Emotion mode: ${type}`);
    speak(line);
  }

  const gradient = `linear-gradient(90deg, ${current.colors[0]}, ${current.colors[1]}, ${current.colors[2]})`;

  return (
    <div
      style={{
        background: "#050505",
        minHeight: "100vh",
        color: "white",
        padding: "28px 16px 60px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div style={{ maxWidth: 420, margin: "0 auto" }}>
        <div
          style={{
            background: "#111",
            border: "1px solid #222",
            borderRadius: 24,
            padding: 20,
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
          }}
        >
          <div style={{ fontSize: 12, letterSpacing: 2, color: "#999", textTransform: "uppercase" }}>
            World Cup NFC Fan Page
          </div>
          <h1 style={{ margin: "10px 0 8px", fontSize: 42, lineHeight: 1.1 }}>Tap to Support</h1>
          <div style={{ color: "#bbb", fontSize: 15 }}>
            A mobile landing page for your NFC bracelet.
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            background: "#101010",
            border: "1px solid #232323",
            borderRadius: 28,
            padding: 18,
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
                Selected Team
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>
                {current.emoji} {current.title}
              </div>
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#ddd",
                background: "#1b1b1b",
                border: "1px solid #2d2d2d",
                borderRadius: 999,
                padding: "8px 12px"
              }}
            >
              NFC Live
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              background: "#fff",
              color: "#111",
              borderRadius: 20,
              padding: 14,
              textAlign: "center"
            }}
          >
            <div
              style={{
                background: gradient,
                borderRadius: 14,
                padding: "16px 12px",
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: 1,
                color: "#111"
              }}
            >
              {current.title}
            </div>
            <div
              style={{
                marginTop: 12,
                display: "inline-block",
                background: "#000",
                color: "#fff",
                padding: "10px 18px",
                borderRadius: 12,
                fontWeight: 700,
                fontSize: 18
              }}
            >
              TAP ⚡ SUPPORT
            </div>
          </div>

          <div style={{ marginTop: 14, textAlign: "center", color: "#bdbdbd", fontSize: 15 }}>{current.subtitle}</div>

          <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
            {Object.keys(teams).map((name) => (
              <button
                key={name}
                onClick={() => changeTeam(name)}
                style={{
                  flex: 1,
                  padding: "12px 10px",
                  borderRadius: 14,
                  border: team === name ? "none" : "1px solid #333",
                  background: team === name ? "#fff" : "#161616",
                  color: team === name ? "#000" : "#fff",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            background: "#111",
            border: "1px solid #232323",
            borderRadius: 24,
            padding: 18
          }}
        >
          <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Voice Message
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.25, marginTop: 10 }}>
            “{text}”
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button
              onClick={() => {
                setStatus(`Now playing a ${team} chant.`);
                speak(text);
              }}
              style={{
                flex: 1,
                padding: "14px 12px",
                background: "#fff",
                color: "#000",
                border: "none",
                borderRadius: 14,
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              ▶ Play Chant
            </button>
            <button
              onClick={randomText}
              style={{
                flex: 1,
                padding: "14px 12px",
                background: "#33d17a",
                color: "#000",
                border: "none",
                borderRadius: 14,
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              ✨ One More
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            background: "#111",
            border: "1px solid #232323",
            borderRadius: 24,
            padding: 18
          }}
        >
          <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Today’s Match
          </div>
          <div
            style={{
              marginTop: 12,
              padding: 16,
              background: "#171717",
              borderRadius: 18,
              fontSize: 22,
              fontWeight: 700
            }}
          >
            {current.nextMatch}
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            background: "#111",
            border: "1px solid #232323",
            borderRadius: 24,
            padding: 18
          }}
        >
          <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Emotion Buttons
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button
              onClick={() => setEmotion("hype")}
              style={{ flex: 1, padding: 14, border: "none", borderRadius: 14, background: "#ffb14a", fontWeight: 700, cursor: "pointer" }}
            >
              🔥 Hype
            </button>
            <button
              onClick={() => setEmotion("nervous")}
              style={{ flex: 1, padding: 14, border: "none", borderRadius: 14, background: "#7ec8ff", fontWeight: 700, cursor: "pointer" }}
            >
              😰 Nervous
            </button>
            <button
              onClick={() => setEmotion("celebrate")}
              style={{ flex: 1, padding: 14, border: "none", borderRadius: 14, background: "#b8ef4c", fontWeight: 700, cursor: "pointer" }}
            >
              🎉 Win
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            background: "#111",
            border: "1px solid #232323",
            borderRadius: 24,
            padding: 18
          }}
        >
          <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Predict the Winner
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {["Argentina", "USA", "Brazil"].map((name) => (
              <button
                key={name}
                onClick={() => {
                  setPrediction(name);
                  setStatus(`Prediction saved: ${name}`);
                }}
                style={{
                  flex: 1,
                  padding: 14,
                  borderRadius: 14,
                  border: prediction === name ? "none" : "1px solid #333",
                  background: prediction === name ? "#fff" : "#171717",
                  color: prediction === name ? "#000" : "#fff",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {teams[name].emoji} {name}
              </button>
            ))}
          </div>
          <div style={{ marginTop: 12, color: "#bcbcbc" }}>
            {prediction ? `You chose ${prediction} to win.` : "Make your prediction and share it with friends."}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <div
            style={{
              flex: 1,
              background: "#111",
              border: "1px solid #232323",
              borderRadius: 24,
              padding: 18
            }}
          >
            <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
              Relationship Line
            </div>
            <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700 }}>Watch Together</div>
            <div style={{ marginTop: 8, color: "#bdbdbd", lineHeight: 1.5 }}>
              No matter who wins, we watch together.
            </div>
          </div>

          <div
            style={{
              flex: 1,
              background: "#111",
              border: "1px solid #232323",
              borderRadius: 24,
              padding: 18
            }}
          >
            <div style={{ fontSize: 12, color: "#8f8f8f", letterSpacing: 1.5, textTransform: "uppercase" }}>
              Status
            </div>
            <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700 }}>Fan Mode</div>
            <div style={{ marginTop: 8, color: "#bdbdbd", lineHeight: 1.5 }}>{status}</div>
          </div>
        </div>

        <button
          style={{
            width: "100%",
            marginTop: 18,
            padding: "18px 16px",
            fontWeight: 800,
            fontSize: 18,
            background: "linear-gradient(90deg, #ffd54f, #ffb300)",
            color: "#000",
            border: "none",
            borderRadius: 18,
            cursor: "pointer",
            boxShadow: "0 10px 24px rgba(255,193,7,0.2)"
          }}
          onClick={() => window.open("https://你的shopify链接", "_blank")}
        >
          Shop More Teams
        </button>
      </div>
    </div>
  );
}
