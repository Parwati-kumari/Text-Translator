import React, { useState } from "react";
import axios from "axios";

function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("hi");

  const translateText = async () => {
    const options = {
      method: "POST",
      url: "https://google-translator9.p.rapidapi.com/v2",
      headers: {
        "x-rapidapi-key": "8426039006msh3de04d46192bbd1p1bd3dcjsnfddd6d257a39",
        "x-rapidapi-host": "google-translator9.p.rapidapi.com",
        "Content-Type": "application/json",
      },
      data: {
        q: inputText,
        source: "en",
        target: language,
        format: "text",
      },
    };

    try {
      const response = await axios.request(options);

      setTranslatedText(response.data.data.translations[0].translatedText);
    } catch (error) {
      console.log(error);
      alert("Translation Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 p-4">
      <div className="bg-gray-800 text-white p-8 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-6">Text Translator</h1>

        {/* Input Box */}
        <textarea
          className="w-full bg-gray-700 text-white border border-gray-600 p-3 rounded-xl mb-4 outline-none"
          rows="5"
          placeholder="Enter Your Text..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        {/* Language Dropdown */}
        <select
          className="w-full bg-gray-700 text-white border border-gray-600 p-3 rounded-xl mb-4 outline-none"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
          <option value="ja">Japanese</option>
          <option value="it">Italian</option>
        </select>

        {/* Translate Button */}
        <button
          onClick={translateText}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-semibold transition duration-300"
        >
          Translate
        </button>

        {/* Output Box */}
        <textarea
          className="w-full bg-gray-700 text-white border border-gray-600 p-3 rounded-xl mt-4 outline-none"
          rows="5"
          value={translatedText}
          readOnly
          placeholder="Translated text will appear here..."
        />
      </div>
    </div>
  );
}

export default App;
