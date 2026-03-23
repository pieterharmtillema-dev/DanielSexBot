"use client";

import { useEffect, useMemo, useState } from "react";

type LanguagePack = {
  code: string;
  name: string;
  locale: string;
  intro: string;
  lines: string[];
};

const LANGUAGE_PACKS: LanguagePack[] = [
  {
    code: "en",
    name: "English",
    locale: "en-US",
    intro: "A razor-sharp stranger with zero patience.",
    lines: [
      "Listen up, you absolute disaster.",
      "You soggy little menace.",
      "You have the energy of a broken shopping cart.",
      "Move along, you loudmouthed clown."
    ]
  },
  {
    code: "es",
    name: "Spanish",
    locale: "es-ES",
    intro: "Fast, dramatic, and fully unimpressed.",
    lines: [
      "Eres un desastre con piernas.",
      "Vaya payaso pesado eres.",
      "Tienes el carisma de una tostadora rota.",
      "Anda, no molestes mas, bobo."
    ]
  },
  {
    code: "fr",
    name: "French",
    locale: "fr-FR",
    intro: "Elegant delivery, brutal intent.",
    lines: [
      "Tu es insupportable, pauvre idiot.",
      "Quel clown fatigant tu fais.",
      "Tu as le charme d'une poubelle humide.",
      "Degage avec ton energie de catastrophe."
    ]
  },
  {
    code: "de",
    name: "German",
    locale: "de-DE",
    intro: "Precise, cold, and weirdly devastating.",
    lines: [
      "Du bist ein wandelnder Unfall.",
      "Was fur ein peinlicher Trottel.",
      "Du nervst wie ein kaputter Rauchmelder.",
      "Mach dich weg, du Chaosfigur."
    ]
  },
  {
    code: "it",
    name: "Italian",
    locale: "it-IT",
    intro: "Expressive hands, lethal eye-roll.",
    lines: [
      "Sei un disastro ambulante.",
      "Che idiota rumoroso sei.",
      "Hai il fascino di un secchio bagnato.",
      "Vai via, pagliaccio."
    ]
  },
  {
    code: "ja",
    name: "Japanese",
    locale: "ja-JP",
    intro: "Calm voice, sharp contempt.",
    lines: [
      "Honto ni mezurashii kurai jamada ne.",
      "Anata wa hontoni mendokusai.",
      "Sono uwasa, zenbu uzai dake.",
      "Mou ii kara, doko ka itte."
    ]
  }
];

const randomItem = (items: string[]) => {
  const index = Math.floor(Math.random() * items.length);
  return items[index];
};

export function HomePageClient() {
  const [selectedCode, setSelectedCode] = useState(LANGUAGE_PACKS[0].code);
  const [line, setLine] = useState(LANGUAGE_PACKS[0].lines[0]);
  const [status, setStatus] = useState("Tap the button and get roasted.");

  const selectedPack = useMemo(
    () => LANGUAGE_PACKS.find((pack) => pack.code === selectedCode) ?? LANGUAGE_PACKS[0],
    [selectedCode]
  );

  useEffect(() => {
    setLine(selectedPack.lines[0]);
    setStatus(`Loaded ${selectedPack.name}.`);
  }, [selectedPack]);

  const speakLine = (nextLine: string) => {
    if (
      typeof window === "undefined" ||
      typeof SpeechSynthesisUtterance === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      setStatus("Your browser does not support speech playback, but the insults still work.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(nextLine);
    utterance.lang = selectedPack.locale;

    const voices = window.speechSynthesis.getVoices();
    const matchingVoice =
      voices.find(
        (voice) =>
          voice.lang.toLowerCase().startsWith(selectedPack.locale.toLowerCase().split("-")[0]) &&
          /female|woman|zira|samantha|victoria|karen|moira|ava/i.test(voice.name)
      ) ??
      voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(selectedPack.locale.toLowerCase().split("-")[0])
      );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.rate = 0.95;
    utterance.pitch = 1.05;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setStatus(`Speaking in ${selectedPack.name}.`);
  };

  const generateRoast = () => {
    const nextLine = randomItem(selectedPack.lines);
    setLine(nextLine);
    speakLine(nextLine);
  };

  return (
    <main className="shell">
      <section className="hero-card">
        <p className="eyebrow">Vercel-ready insult machine</p>
        <h1>Swear Globe</h1>
        <p className="lede">
          Pick a language, press the button, and let a deeply unimpressed fictional woman roast
          you with browser voice playback.
        </p>

        <div className="control-row">
          <label className="picker">
            <span>Language</span>
            <select value={selectedCode} onChange={(event) => setSelectedCode(event.target.value)}>
              {LANGUAGE_PACKS.map((pack) => (
                <option key={pack.code} value={pack.code}>
                  {pack.name}
                </option>
              ))}
            </select>
          </label>

          <button className="blast-button" onClick={generateRoast} type="button">
            Roast Me
          </button>
        </div>

        <div className="dialogue">
          <p className="persona">{selectedPack.intro}</p>
          <blockquote>{line}</blockquote>
          <p className="status">{status}</p>
        </div>

        <div className="language-grid">
          {LANGUAGE_PACKS.map((pack) => (
            <button
              key={pack.code}
              className={pack.code === selectedCode ? "chip chip-active" : "chip"}
              onClick={() => setSelectedCode(pack.code)}
              type="button"
            >
              {pack.name}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
