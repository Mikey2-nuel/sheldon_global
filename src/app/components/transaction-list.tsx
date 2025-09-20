import React from 'react';
import '../styles/transaction-list.css';

export default function TransactionList() {
  return (
    <section className="transaction-list">
      <h3>Recent Transactions</h3>
      <ul>
        <li>Sent $200 to John • Aug 24</li>
        <li>Received $500 from Alice • Aug 23</li>
        <li>Crypto Buy: ETH • Aug 22</li>
      </ul>
    </section>
  );
}
