import React, { useState } from "react";

type InvestmentPlan = {
  type: string;
  idealFor: string;
  minDeposit: string;
  maxDeposit: string;
  percentageProfit: string;
  duration: string;
};

type PaymentFormProps = {
  plan: InvestmentPlan;
};

export default function PaymentForm({ plan }: PaymentFormProps) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const min = parseFloat(plan.minDeposit.replace(/[^0-9.]/g, ''));
    const max = plan.maxDeposit === 'Unlimited' ? Infinity : parseFloat(plan.maxDeposit.replace(/[^0-9.]/g, ''));
    const deposit = parseFloat(amount);

    if (isNaN(deposit) || deposit < min || deposit > max) {
      setError(`Deposit must be between ${plan.minDeposit} and ${plan.maxDeposit}`);
      return;
    }

    setError('');
    alert(`Proceeding with ${deposit} deposit for ${plan.type}`);
  };

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <h4>Selected Plan: {plan.type}</h4>
      <label>
        Enter Deposit Amount:
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={`Min: ${plan.minDeposit}, Max: ${plan.maxDeposit}`}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Proceed to Payment</button>
    </form>
  );
}
