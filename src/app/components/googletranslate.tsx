"use client";
import { useEffect } from "react";
import '../styles/googletranslate.css';

export default function GoogleTranslate() {
  useEffect(() => {
  const addGoogleTranslateScript = () => {
    const script = document.createElement("script");
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
  };

  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      { pageLanguage: "en", autoDisplay: false },
      "google_translate_element"
    );
  };

  addGoogleTranslateScript();
}, []);

  return <div id="google_translate_element" className="translate-widget" />;
}
