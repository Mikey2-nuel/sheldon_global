import React from 'react';
import '../styles/balance-overview.css';

export default function BalanceOverview() {
  return (
    <section className="balance-overview">
      <h3>Available Balance</h3>
      <div className="balance-amount">$12,450.00</div>
      <p>Updated 2 mins ago</p>
    </section>
  );
}
