import { useState } from "react";
import "./Translator.css";

const languages = [
  { code: "hi", name: "Hindi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "bn", name: "Bengali" },
  { code: "ur", name: "Urdu" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "mr", name: "Marathi" },
  { code: "gu", name: "Gujarati" },
  { code: "pa", name: "Punjabi" },
  { code: "tr", name: "Turkish" },
  { code: "nl", name: "Dutch" },
];

const Translator = () => {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translateText = async () => {
    if (!text.trim()) {
      setError("Please enter text");
      return;
    }

    setLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const res = await fetch(
        "https://text-translator2.p.rapidapi.com/translate",
        {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded",
            "X-RapidAPI-Key": import.meta.env.VITE_TRANSLATE_API_KEY,
            "X-RapidAPI-Host": "text-translator2.p.rapidapi.com",
          },
          body: new URLSearchParams({
            source_language: "en",
            target_language: language,
            text,
          }),
        }
      );

      const data = await res.json();
      setTranslatedText(data?.data?.translatedText || "");
    } catch {
      setError("Translation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="translator-page">
      <div className="translator-card">
        <h2> Text Translator</h2>
        <p className="subtitle">Translate English text into multiple languages</p>

        <textarea
          placeholder="Enter text in English..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="controls">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>

          <button onClick={translateText}>
            {loading ? "Translating..." : "Translate"}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {translatedText && (
          <div className="output">
            <h4>Translated Text</h4>
            <p>{translatedText}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Translator;
