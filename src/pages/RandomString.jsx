import { useState, useCallback, useEffect } from "react";
import "./RandomString.css";

const RandomString = () => {
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let result = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      result += chars[array[i] % chars.length];
    }

    setRandomString(result);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(randomString);
  };

  return (
    <div className="generator-page">
      <div className="generator-card">
        <h2>Random String Generator</h2>
        <p className="subtitle">Generate secure random strings instantly</p>

        {/* Length */}
        <div className="field">
          <label>Length: {length}</label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            style={{ "--progress": `${((length - 4) / 28) * 100}%` }}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        {/* Options */}
        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers((p) => !p)}
            />
            Include Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols((p) => !p)}
            />
            Include Symbols
          </label>
        </div>

        {/* Output */}
        <div className="output-box">{randomString}</div>

        {/* Buttons */}
        <div className="buttons">
          <button onClick={generateString}>Generate</button>
          <button className="copy" onClick={copyToClipboard}>
            Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default RandomString;
