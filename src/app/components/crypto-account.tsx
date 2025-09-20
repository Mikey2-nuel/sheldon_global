import React from 'react';
import '../styles/crypto-account.css';

export default function CryptoAccount() {
  return (
    <section className="crypto-account">
      <h3>Crypto Wallet</h3>
      <div className="crypto-details">
        <div>BTC: 0.45</div>
        <div>ETH: 2.3</div>
        <div>USDT: $1,200</div>
      </div>
    </section>
  );
}
