import { useEffect, useRef, useState } from 'react';

export default function Dashboard() {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'activity', label: 'Activity' }
  ];

  const [activeTab, setActiveTab] = useState('overview');
  const [focusIndex, setFocusIndex] = useState(0);
  const tabRefs = useRef([]);

  useEffect(() => {
    if (tabRefs.current[focusIndex]) {
      tabRefs.current[focusIndex].focus();
    }
  }, [focusIndex]);

  const onKeyDownTabs = (e) => {
    const { key } = e;
    const max = tabs.length - 1;
    if (key === 'ArrowRight') {
      e.preventDefault();
      setFocusIndex((i) => (i === max ? 0 : i + 1));
    } else if (key === 'ArrowLeft') {
      e.preventDefault();
      setFocusIndex((i) => (i === 0 ? max : i - 1));
    } else if (key === 'Home') {
      e.preventDefault();
      setFocusIndex(0);
    } else if (key === 'End') {
      e.preventDefault();
      setFocusIndex(max);
    } else if (key === 'Enter' || key === ' ') {
      e.preventDefault();
      setActiveTab(tabs[focusIndex].id);
    }
  };

  return (
    <section className="dashboard" aria-labelledby="dashboard-title">
      <header className="dash-header">
        <div>
          <h2 id="dashboard-title" className="dash-title">Dashboard</h2>
          <p className="dash-subtitle">A concise view of key shipment metrics and recent activity.</p>
        </div>
      </header>

      <nav
        className="dash-tabs"
        role="tablist"
        aria-label="Dashboard sections"
        onKeyDown={onKeyDownTabs}
      >
        {tabs.map((t, i) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              className={`dash-tab ${selected ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab(t.id);
                setFocusIndex(i);
              }}
            >
              {t.label}
            </button>
          );
        })}
        <span className="dash-tabs-fill" aria-hidden="true"></span>
      </nav>

      {activeTab === 'overview' && (
        <div
          id="panel-overview"
          role="tabpanel"
          aria-labelledby="tab-overview"
          className="dash-panel"
        >
          <section aria-labelledby="kpi-heading" className="dash-section">
            <h3 id="kpi-heading" className="dash-section-title">Key Performance</h3>
            <div className="kpi-grid">
              <article className="dash-card kpi" aria-label="On-time Deliveries">
                <div className="kpi-label">On-time Deliveries</div>
                <div className="kpi-value">94%</div>
                <div className="kpi-trend up" aria-label="up 2.1 percent">+2.1%</div>
              </article>
              <article className="dash-card kpi" aria-label="In Transit">
                <div className="kpi-label">In Transit</div>
                <div className="kpi-value">128</div>
                <div className="kpi-trend neutral" aria-label="down 4 shipments">-4</div>
              </article>
              <article className="dash-card kpi" aria-label="Delayed">
                <div className="kpi-label">Delayed</div>
                <div className="kpi-value">9</div>
                <div className="kpi-trend down" aria-label="up 1 shipment">+1</div>
              </article>
              <article className="dash-card kpi" aria-label="Average Transit Time">
                <div className="kpi-label">Avg Transit Time</div>
                <div className="kpi-value">3.2d</div>
                <div className="kpi-trend up" aria-label="down 0.3 days">-0.3d</div>
              </article>
            </div>
          </section>

          <section aria-labelledby="overview-detail-heading" className="dash-section">
            <h3 id="overview-detail-heading" className="dash-section-title">Overview Details</h3>
            <div className="two-col">
              <article className="dash-card">
                <div className="card-title">Recent Shipments (sample)</div>
                <ul className="list">
                  <li>
                    <span className="badge status in-transit" aria-hidden>•</span>
                    SHP-1001 • Los Angeles → Dallas • In Transit
                  </li>
                  <li>
                    <span className="badge status delivered" aria-hidden>•</span>
                    SHP-1002 • New York → Chicago • Delivered
                  </li>
                  <li>
                    <span className="badge status delayed" aria-hidden>•</span>
                    SHP-1003 • Seattle → Denver • Delayed
                  </li>
                </ul>
              </article>
              <article className="dash-card">
                <div className="card-title">Quick Actions</div>
                <div className="actions">
                  <button className="btn">View All Shipments</button>
                  <button className="btn btn-primary">Create Shipment</button>
                </div>
              </article>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'metrics' && (
        <div
          id="panel-metrics"
          role="tabpanel"
          aria-labelledby="tab-metrics"
          className="dash-panel"
        >
          <section aria-labelledby="service-metrics" className="dash-section">
            <h3 id="service-metrics" className="dash-section-title">Service Metrics</h3>
            <article className="dash-card">
              <div className="metric">
                <div className="metric-label">On-time Rate</div>
                <div className="metric-bar"><span style={{ width: '94%' }} /></div>
                <div className="metric-value">94%</div>
              </div>
              <div className="metric">
                <div className="metric-label">Capacity Utilization</div>
                <div className="metric-bar"><span style={{ width: '72%' }} /></div>
                <div className="metric-value">72%</div>
              </div>
              <div className="metric">
                <div className="metric-label">Claims Rate</div>
                <div className="metric-bar danger"><span style={{ width: '6%' }} /></div>
                <div className="metric-value">6%</div>
              </div>
            </article>
          </section>

          <section aria-labelledby="lane-performance" className="dash-section">
            <h3 id="lane-performance" className="dash-section-title">Lane Performance</h3>
            <div className="two-col">
              <article className="dash-card">
                <div className="card-title">Top Lanes</div>
                <ul className="list compact">
                  <li>LA → Dallas • On-time 97%</li>
                  <li>NYC → Chicago • On-time 93%</li>
                  <li>Seattle → Denver • On-time 88%</li>
                </ul>
              </article>
              <article className="dash-card">
                <div className="card-title">Carrier Performance</div>
                <ul className="list compact">
                  <li>FedEx • 96% • Low claims</li>
                  <li>UPS • 92% • Low claims</li>
                  <li>DHL • 89% • Moderate claims</li>
                </ul>
              </article>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'activity' && (
        <div
          id="panel-activity"
          role="tabpanel"
          aria-labelledby="tab-activity"
          className="dash-panel"
        >
          <section aria-labelledby="recent-activity" className="dash-section">
            <h3 id="recent-activity" className="dash-section-title">Recent Activity</h3>
            <article className="dash-card">
              <ul className="timeline">
                <li>
                  <span className="dot delivered" aria-hidden />
                  Shipment SHP-1002 delivered in Chicago • 10:21 AM
                </li>
                <li>
                  <span className="dot in-transit" aria-hidden />
                  SHP-1007 departed Phoenix hub • 9:02 AM
                </li>
                <li>
                  <span className="dot delayed" aria-hidden />
                  Delay reported for SHP-1003 (weather) • 8:46 AM
                </li>
                <li>
                  <span className="dot created" aria-hidden />
                  New shipment created SHP-1011 • 8:00 AM
                </li>
              </ul>
            </article>
          </section>
        </div>
      )}

      <style>{`
        .dashboard { color: var(--text); }
        .dash-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
        .dash-title { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: var(--text); }
        .dash-subtitle { margin: 4px 0 0; color: var(--muted); font-size: 14px; }

        /* Tabs */
        .dash-tabs { display: flex; align-items: center; gap: 4px; margin-top: 16px; position: relative; border-bottom: 1px solid var(--border); }
        .dash-tab { appearance: none; -webkit-appearance: none; background: transparent; border: 0; padding: 10px 12px; margin: 0; color: var(--muted); cursor: pointer; border-radius: 8px 8px 0 0; font-weight: 600; font-size: 14px; outline: none; position: relative; }
        .dash-tab:hover { color: var(--text); }
        .dash-tab.is-active { color: var(--text); background: var(--surface-2); }
        .dash-tab.is-active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--accent); }
        .dash-tab:focus-visible { box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.25); }
        .dash-tabs-fill { flex: 1 1 auto; }

        .dash-panel { padding-top: 16px; }

        /* Sections & cards */
        .dash-section { margin-top: 16px; }
        .dash-section-title { margin: 0 0 8px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }

        .dash-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
        .card-title { font-weight: 600; color: var(--text); margin-bottom: 10px; }

        /* KPI */
        .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
        .kpi .kpi-label { color: var(--muted); font-size: 12px; }
        .kpi .kpi-value { font-size: 24px; font-weight: 700; margin-top: 4px; color: var(--text); }
        .kpi .kpi-trend { display: inline-block; margin-top: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; }
        .kpi .kpi-trend.up { color: var(--success); background: rgba(34, 197, 94, 0.15); }
        .kpi .kpi-trend.down { color: var(--danger); background: rgba(239, 68, 68, 0.15); }
        .kpi .kpi-trend.neutral { color: var(--muted); background: var(--surface-2); }

        /* Two column */
        .two-col { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
        .two-col > .dash-card:first-child { grid-column: span 8; }
        .two-col > .dash-card:last-child { grid-column: span 4; }
        @media (max-width: 920px) {
          .two-col > .dash-card:first-child,
          .two-col > .dash-card:last-child { grid-column: 1 / -1; }
        }

        .list { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
        .list.compact { gap: 6px; }
        .badge.status { font-size: 18px; margin-right: 8px; line-height: 1; }
        .status.in-transit { color: var(--accent); }
        .status.delivered { color: var(--success); }
        .status.delayed { color: var(--danger); }

        .actions { display: flex; flex-wrap: wrap; gap: 8px; }
        .btn { appearance: none; -webkit-appearance: none; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); padding: 8px 12px; border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer; }
        .btn:hover { background: var(--surface); }
        .btn:focus-visible { outline: 2px solid rgba(37, 99, 235, 0.25); outline-offset: 2px; }
        .btn-primary { border-color: var(--accent); background: var(--accent); color: white; }
        .btn-primary:hover { background: #1d4ed8; }

        /* Metrics */
        .metric { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; margin-bottom: 10px; }
        .metric-label { color: var(--text); font-size: 14px; }
        .metric-bar { grid-column: 1 / -1; height: 8px; background: var(--surface-2); border-radius: 999px; overflow: hidden; position: relative; }
        .metric-bar span { display: block; height: 100%; background: var(--accent); border-radius: 999px; }
        .metric-bar.danger span { background: var(--danger); }
        .metric-value { font-weight: 700; color: var(--text); }

        /* Timeline */
        .timeline { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
        .timeline li { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; color: var(--text); }
        .timeline .dot { width: 10px; height: 10px; border-radius: 999px; display: inline-block; }
        .timeline .dot.delivered { background: var(--success); }
        .timeline .dot.in-transit { background: var(--accent); }
        .timeline .dot.delayed { background: var(--danger); }
        .timeline .dot.created { background: var(--muted); }
      `}</style>
    </section>
  );
}
