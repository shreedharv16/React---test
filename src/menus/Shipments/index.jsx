const shipments = [
  { id: 'FM-1001', origin: 'Dallas, TX', destination: 'Phoenix, AZ', status: 'In Transit' },
  { id: 'FM-1002', origin: 'Atlanta, GA', destination: 'Miami, FL', status: 'Delivered' },
  { id: 'FM-1003', origin: 'Chicago, IL', destination: 'Denver, CO', status: 'Delayed' },
  { id: 'FM-1004', origin: 'Seattle, WA', destination: 'Boise, ID', status: 'In Transit' }
];

export default function Shipments() {
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Shipments</h2>
      <p className="subtitle">Track and manage your deliveries.</p>

      <div style={{ overflowX: 'auto', marginTop: 12 }}>
        <table role="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>Shipment ID</th>
              <th style={th}>Origin</th>
              <th style={th}>Destination</th>
              <th style={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((s) => (
              <tr key={s.id}>
                <td style={td}>{s.id}</td>
                <td style={td}>{s.origin}</td>
                <td style={td}>{s.destination}</td>
                <td style={{...td, fontWeight: 600}}>{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th = { textAlign: 'left', padding: '10px 8px', borderBottom: '1px solid #e5e7eb', background: '#f8fafc' };
const td = { padding: '10px 8px', borderBottom: '1px solid #f1f5f9' };
