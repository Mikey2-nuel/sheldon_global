import React from 'react';
import '../styles/exchange-rate.css';

export default function ExchangeRate() {
  return (
    <section className="exchange-rate">
      <h3>Exchange Rate</h3>
      <div className="rate-details">
        <p>EUR/USD: 1.085</p>
        <p>Updated 5 mins ago</p>
      </div>
    </section>
  );
}
