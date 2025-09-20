"use client";
import Image from "next/image";
import "../styles/bitcoin-converter.css";

import { useState, useEffect } from "react";

const BitcoinConverter = () => {
  const [currency, setCurrency] = useState("usd");
  const [rate, setRate] = useState<number | null>(null);
  const [btcAmount, setBtcAmount] = useState(1);
  const [fiatAmount, setFiatAmount] = useState<number>(0);

  const fiatCurrencies = [
    { code: "USD", name: "US Dollar" },
    { code: "AED", name: "United Arab Emirates Dirham" },
    { code: "ARS", name: "Argentine Peso" },
    { code: "AUD", name: "Australian Dollar" },
    { code: "BDT", name: "Bangladeshi Taka" },
    { code: "BHD", name: "Bahraini Dinar" },
    { code: "BMD", name: "Bermudian Dollar" },
    { code: "BRL", name: "Brazil Real" },
    { code: "CAD", name: "Canadian Dollar" },
    { code: "CHF", name: "Swiss Franc" },
    { code: "CLP", name: "Chilean Peso" },
    { code: "CZK", name: "Czech Koruna" },
    { code: "DKK", name: "Danish Krone" },
    { code: "GBP", name: "British Pound Sterling" },
    { code: "GEL", name: "Georgian Lari" },
    { code: "HKD", name: "Hong Kong Dollar" },
    { code: "HUF", name: "Hungarian Forint" },
    { code: "ILS", name: "Israeli New Shekel" },
    { code: "INR", name: "Indian Rupee" },
    { code: "KWD", name: "Kuwaiti Dinar" },
    { code: "LKR", name: "Sri Lankan Rupee" },
    { code: "MMK", name: "Burmese Kyat" },
    { code: "MXN", name: "Mexican Peso" },
    { code: "MYR", name: "Malaysian Ringgit" },
    { code: "NGN", name: "Nigerian Naira" },
    { code: "NOK", name: "Norwegian Krone" },
    { code: "NZD", name: "New Zealand Dollar" },
    { code: "PHP", name: "Philippine Peso" },
    { code: "PKR", name: "Pakistani Rupee" },
    { code: "PLN", name: "Polish Zloty" },
    { code: "SAR", name: "Saudi Riyal" },
    { code: "SEK", name: "Swedish Krona" },
    { code: "SGD", name: "Singapore Dollar" },
    { code: "THB", name: "Thai Baht" },
    { code: "TRY", name: "Turkish Lira" },
    { code: "UAH", name: "Ukrainian Hryvnia" },
    { code: "VEF", name: "Venezuelan Bolívar Fuerte" },
    { code: "VND", name: "Vietnamese Đồng" },
    { code: "ZAR", name: "South African Rand" },
    { code: "XDR", name: "IMF Special Drawing Rights" },
  ];

  // Fetch exchange rate when currency changes
  useEffect(() => {
    const fetchRate = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency}`
        );
        const data = await res.json();
        const currentRate = data.bitcoin[currency];
        setRate(currentRate);
        setFiatAmount(btcAmount * currentRate);
      } catch (error) {
        console.error("Error fetching rate:", error);
      }
    };

    fetchRate();
  }, [currency, btcAmount]);

  // Handle BTC input
  const handleBtcChange = (value: string) => {
    const btc = parseFloat(value);
    setBtcAmount(btc);
    if (rate !== null) {
      setFiatAmount(btc * rate);
    }
  };

  // Handle Fiat input
  const handleFiatChange = (value: string) => {
    const fiat = parseFloat(value);
    setFiatAmount(fiat);
    if (rate !== null) {
      setBtcAmount(fiat / rate);
    }
  };

  return (
    <div
      className="bitcoin-converter-container"
    >
      <div className="bitcoin-conv-img-container">
        <Image src="/kanchanara-rhm7H8X5J98-unsplash.jpg" alt="" fill />
      </div>
      <div className="overlayy"></div>
      <h2>Bitcoin Converter</h2>

    <div className="bitcoin-conv-contents">
      <label>
        Select currency:
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value.toLowerCase())}
        >
          {fiatCurrencies.map(({ code, name }) => (
            <option key={code} value={code.toLowerCase()}>
              {code} – {name}
            </option>
          ))}
        </select>
      </label>

      <br />
      <br />

      <label>
        BTC Amount:
        <input
          type="string"
          value={isNaN(btcAmount) ? 0 : btcAmount}
          onChange={(e) => handleBtcChange(e.target.value)}
          step="0.0001"
        />
      </label>

      <br />
      <br />

      <label>
        {currency.toUpperCase()} Amount:
        {rate && (
          <input
            type="string"
            value={
              isNaN(fiatAmount)
                ? 0
                : fiatAmount
            }
            onChange={(e) => handleFiatChange(e.target.value)}
            step="0.01"
          />
        )}
      </label>

      <br />
      <br />

      {rate && (
        <p className="center-me">
          Current Rate: 1 BTC = {rate.toFixed(2)} {currency.toUpperCase()}
        </p>
      )}
      </div>
    </div>
  );
};

export default BitcoinConverter;
