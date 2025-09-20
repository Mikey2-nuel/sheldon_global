"use client";
import React, { useEffect, useState, useRef } from "react";
import GoogleTranslate from "./googletranslate";
import Link from "next/link";
import {
  HomeIcon,
  UserIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import "../styles/navbar.css";

type MarketData = {
  total_supply: number;
  max_supply: number;
  circulating_supply: number;
  market_cap: { usd: number };
  fully_diluted_valuation: { usd: number };
  total_volume: { usd: number };
};

interface Crypto {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
}

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<MarketData | null>(null);
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () =>
      document.removeEventListener("click", handleClickOutside, true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const dropdown = document.getElementById(
        "custom-translate"
      ) as HTMLSelectElement | null;
      const googleCombo = document.querySelector(
        ".goog-te-combo"
      ) as HTMLSelectElement | null;

      if (dropdown && googleCombo) {
        dropdown.addEventListener("change", () => {
          const selectedLang = dropdown.value;
          googleCombo.value = selectedLang;
          googleCombo.dispatchEvent(new Event("change"));
        });

        clearInterval(interval); // Stop polling once synced
      }
    }, 500); // Check every 500ms

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch("https://api.coingecko.com/api/v3/coins/bitcoin")
      .then((res) => res.json())
      .then((json) => {
        setData(json.market_data);
        console.log(json.market_data); // ✅ Correct logging
      });
  }, []);

  useEffect(() => {
    const fetchCryptos = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&page=1&price_change_percentage=24h",
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setCryptos(data);
      } catch (error) {
        console.error("Failed to fetch cryptos:", error);
      }
    };

    fetchCryptos();
    const interval = setInterval(fetchCryptos, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="nav-main-container">
      <nav className="sub-nav">
        {data && (
          <div className="daily-live-data">
            <p>FDV: ${data.fully_diluted_valuation.usd.toLocaleString()}</p>
            <p>
              Vol/Mkt Cap (24h):{" "}
              {((data.total_volume.usd / data.market_cap.usd) * 100).toFixed(2)}
              %
            </p>
            <p>Total Supply: {data.total_supply.toLocaleString()} BTC</p>
            <p>Max Supply: {data.max_supply.toLocaleString()} BTC</p>
            <p className="border-none">
              Circulating Supply: {data.circulating_supply.toLocaleString()} BTC
            </p>
          </div>
        )}

        <GoogleTranslate />

        <select
          id="custom-translate"
          name="language"
          className="language-dropdown"
        >
          <option value="">Select Language</option>
          <option value="ab">Abkhaz</option>
          <option value="ace">Acehnese</option>
          <option value="ach">Acholi</option>
          <option value="aa">Afar</option>
          <option value="af">Afrikaans</option>
          <option value="sq">Albanian</option>
          <option value="alz">Alur</option>
          <option value="am">Amharic</option>
          <option value="ar">Arabic</option>
          <option value="hy">Armenian</option>
          <option value="as">Assamese</option>
          <option value="av">Avar</option>
          <option value="awa">Awadhi</option>
          <option value="ay">Aymara</option>
          <option value="az">Azerbaijani</option>
          <option value="ban">Balinese</option>
          <option value="bal">Baluchi</option>
          <option value="bm">Bambara</option>
          <option value="bci">Baoulé</option>
          <option value="ba">Bashkir</option>
          <option value="eu">Basque</option>
          <option value="btx">Batak Karo</option>
          <option value="bts">Batak Simalungun</option>
          <option value="bbc">Batak Toba</option>
          <option value="be">Belarusian</option>
          <option value="bem">Bemba</option>
          <option value="bn">Bengali</option>
          <option value="bew">Betawi</option>
          <option value="bho">Bhojpuri</option>
          <option value="bik">Bikol</option>
          <option value="bs">Bosnian</option>
          <option value="br">Breton</option>
          <option value="bg">Bulgarian</option>
          <option value="bua">Buryat</option>
          <option value="yue">Cantonese</option>
          <option value="ca">Catalan</option>
          <option value="ceb">Cebuano</option>
          <option value="ch">Chamorro</option>
          <option value="ce">Chechen</option>
          <option value="ny">Chichewa</option>
          <option value="zh-CN">Chinese (Simplified)</option>
          <option value="zh-TW">Chinese (Traditional)</option>
          <option value="chk">Chuukese</option>
          <option value="cv">Chuvash</option>
          <option value="co">Corsican</option>
          <option value="crh">Crimean Tatar (Cyrillic)</option>
          <option value="crh-Latn">Crimean Tatar (Latin)</option>
          <option value="hr">Croatian</option>
          <option value="cs">Czech</option>
          <option value="da">Danish</option>
          <option value="fa-AF">Dari</option>
          <option value="dv">Dhivehi</option>
          <option value="din">Dinka</option>
          <option value="doi">Dogri</option>
          <option value="dov">Dombe</option>
          <option value="nl">Dutch</option>
          <option value="dyu">Dyula</option>
          <option value="dz">Dzongkha</option>
          <option value="eo">Esperanto</option>
          <option value="et">Estonian</option>
          <option value="ee">Ewe</option>
          <option value="fo">Faroese</option>
          <option value="fj">Fijian</option>
          <option value="tl">Filipino</option>
          <option value="fi">Finnish</option>
          <option value="fon">Fon</option>
          <option value="fr">French</option>
          <option value="fr-CA">French (Canada)</option>
          <option value="fy">Frisian</option>
          <option value="fur">Friulian</option>
          <option value="ff">Fulani</option>
          <option value="gaa">Ga</option>
          <option value="gl">Galician</option>
          <option value="ka">Georgian</option>
          <option value="de">German</option>
          <option value="el">Greek</option>
          <option value="gn">Guarani</option>
          <option value="gu">Gujarati</option>
          <option value="ht">Haitian Creole</option>
          <option value="ha">Hausa</option>
          <option value="haw">Hawaiian</option>
          <option value="iw">Hebrew</option>
          <option value="hi">Hindi</option>
          <option value="hmn">Hmong</option>
          <option value="hu">Hungarian</option>
          <option value="is">Icelandic</option>
          <option value="ig">Igbo</option>
          <option value="id">Indonesian</option>
          <option value="ga">Irish Gaelic</option>
          <option value="it">Italian</option>
          <option value="ja">Japanese</option>
          <option value="jw">Javanese</option>
          <option value="kn">Kannada</option>
          <option value="kk">Kazakh</option>
          <option value="km">Khmer</option>
          <option value="ko">Korean</option>
          <option value="ku">Kurdish (Kurmanji)</option>
          <option value="ckb">Kurdish (Sorani)</option>
          <option value="ky">Kyrgyz</option>
          <option value="lo">Lao</option>
          <option value="la">Latin</option>
          <option value="lv">Latvian</option>
          <option value="lt">Lithuanian</option>
          <option value="mk">Macedonian</option>
          <option value="mg">Malagasy</option>
          <option value="ms">Malay</option>
          <option value="ml">Malayalam</option>
          <option value="mt">Maltese</option>
          <option value="mi">Maori</option>
          <option value="mr">Marathi</option>
          <option value="mn">Mongolian</option>
          <option value="my">Myanmar (Burmese)</option>
          <option value="ne">Nepali</option>
          <option value="no">Norwegian</option>
          <option value="or">Odia (Oriya)</option>
          <option value="ps">Pashto</option>
          <option value="fa">Persian</option>
          <option value="pl">Polish</option>
          <option value="pt">Portuguese (Brazil)</option>
          <option value="pt-PT">Portuguese (Portugal)</option>
          <option value="pa">Punjabi</option>
          <option value="ro">Romanian</option>
          <option value="ru">Russian</option>
          <option value="sr">Serbian</option>
          <option value="si">Sinhala</option>
          <option value="sk">Slovak</option>
          <option value="sl">Slovenian</option>
          <option value="so">Somali</option>
          <option value="es">Spanish</option>
          <option value="sw">Swahili</option>
          <option value="sv">Swedish</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="th">Thai</option>
          <option value="tr">Turkish</option>
          <option value="uk">Ukrainian</option>
          <option value="ur">Urdu</option>
          <option value="uz">Uzbek</option>
          <option value="vi">Vietnamese</option>
          <option value="cy">Welsh</option>
          <option value="xh">Xhosa</option>
          <option value="yi">Yiddish</option>
          <option value="yo">Yoruba</option>
          <option value="zu">Zulu</option>
        </select>
      </nav>

      <nav className="desktop-navbar">
        <a href="/" className="hover:text-accent">
          <h1 className="text-xl font-bold">sheldon global</h1>
        </a>
        <div className="desk-nav-links space-x-4">
          <a href="/" className="hover:text-accent">
            Home
          </a>
          <a href="/pages/about-us-proper">About Us</a>
          <a href="/pages/guide" className="hover:text-accent">
            Guide
          </a>
          <a href="/pages/investment-plans">Plans</a>
          <a href="/pages/affiliate" className="hover:text-accent">
            Affiliate
          </a>
          <a href="/pages/fa-questions">Faq</a>
          <a href="/pages/contact-us" className="hover:text-accent">
            Contact us
          </a>
          <a href="/pages/signup">sign up</a>
          <a href="/pages/signin" className="hover:text-accent">
            Sign in
          </a>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="mobile-navbar">
        <div className="mobile-header">
          <a href="/" className="hover:text-accent">
          <h1 className="text-xl font-bold">sheldon global</h1>
          </a>
          <button
            className="hamburger"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <div className="line" />
            <div className="line" />
            <div className="line" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`mobile-menu-overlay ${mobileMenuOpen ? "active" : ""}`}>
            <button
              className="close-button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
            <div className="mobile-nav-links">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link
                href="/pages/about-us-proper"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/pages/guide"
                onClick={() => setMobileMenuOpen(false)}
              >
                Guide
              </Link>
              <Link
                href="/pages/investment-plans"
                onClick={() => setMobileMenuOpen(false)}
              >
                Plans
              </Link>
              <Link
                href="/pages/affiliate"
                onClick={() => setMobileMenuOpen(false)}
              >
                Affiliate
              </Link>
              <Link
                href="/pages/fa-questions"
                onClick={() => setMobileMenuOpen(false)}
              >
                Faq
              </Link>
              <Link
                href="/pages/contact-us"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
              <Link
                href="/pages/signup"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
              <Link
                href="/pages/signin"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </nav>

      {!data ? (
        <p>Loading...</p>
      ) : (
        <div className="ticker-container">
          <div className="ticker-scroll">
            {[...cryptos, ...cryptos].map((coin, index) => {
              const isProfit = coin.price_change_percentage_24h >= 0;
              const icon = isProfit ? "🔼" : "🔽";
              const className = isProfit ? "profit" : "loss";

              return (
                <span key={`${coin.id}-${index}`} className="ticker-item">
                  {coin.name} ({coin.symbol.toUpperCase()}): $
                  {coin.current_price.toLocaleString()}
                  <span className={className}>
                    {icon} {coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
