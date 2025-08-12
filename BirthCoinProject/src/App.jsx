import React, { useState } from 'react';

export default function App() {
  const [balance, setBalance] = useState(0);
  const [loanRequests, setLoanRequests] = useState([]);

  const claimMonthlyCoin = () => {
    setBalance(balance + 100);
  };

  const requestLoan = (company, amount, rate) => {
    setLoanRequests([...loanRequests, { company, amount, rate, approved: false }]);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>🌍 BirthCoin Demo</h1>
      <p>Monthly Universal Basic Coin Distribution + Peer-to-Company Lending</p>
      <h2>💰 Your Balance: {balance} BC</h2>
      <button onClick={claimMonthlyCoin}>Claim Monthly Coin</button>
      <hr />
      <h3>🏢 Request Loan</h3>
      <button onClick={() => requestLoan("Microsoft", 1000, 3)}>Microsoft Loan Request</button>
      <ul>
        {loanRequests.map((req, i) => (
          <li key={i}>{req.company} wants {req.amount} BC at {req.rate}% APR</li>
        ))}
      </ul>
    </div>
  );
}
