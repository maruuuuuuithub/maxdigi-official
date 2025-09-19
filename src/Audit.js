import React from 'react';

export default function Audit() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Ad Account Audit</h1>
      <p>Submit your ad account details for a free audit. We'll send you insights and suggestions to improve your campaigns.</p>

      <form style={{ maxWidth: '400px', margin: 'auto', textAlign: 'left' }}>
        <label>Full Name</label>
        <input type="text" placeholder="Your name" style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />

        <label>Email Address</label>
        <input type="email" placeholder="you@example.com" style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />

        <label>Ad Account Link</label>
        <input type="text" placeholder="Paste your account link here" style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />

        <button type="submit" style={{ padding: '10px 20px', background: '#333', color: 'white', border: 'none' }}>
          Submit Audit Request
        </button>
      </form>
    </div>
  );
}
