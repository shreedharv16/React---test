import { useState } from 'react';

export default function Settings() {
  const [company, setCompany] = useState('QuickMovers logistics');
  const [email, setEmail] = useState('ops@fastmovers.example');

  function handleSubmit(e) {
    e.preventDefault();
    alert('Settings saved');
  }

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Settings</h2>
      <p className="subtitle">Update company preferences.</p>

      <form onSubmit={handleSubmit} className="card" style={{ padding: 16, marginTop: 12 }}>
        <label htmlFor="company" style={labelStyle}>Company name</label>
        <input
          id="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={inputStyle}
        />

        <label htmlFor="email" style={labelStyle}>Ops email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>Save Changes</button>
      </form>
    </div>
  );
}

const labelStyle = { display: 'block', fontWeight: 600, marginTop: 8 };
const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 6,
  border: '1px solid #e5e7eb',
  marginTop: 6
};
const buttonStyle = {
  marginTop: 14,
  padding: '10px 14px',
  borderRadius: 6,
  border: '1px solid #0284c7',
  background: '#0ea5e9',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 600
};
