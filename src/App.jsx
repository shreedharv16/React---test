import React, { useEffect, useRef, useState } from "react";

function App() {
  // Accessibility: ensure page language is announced
  useEffect(() => {
    document.documentElement.setAttribute("lang", "en");
  }, []);

  // Tabs (Overview, Details) with full keyboard support
  const tabLabels = ["Overview", "Details"];
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = [useRef(null), useRef(null)];

  const focusTab = (index) => {
    const el = tabRefs[index]?.current;
    if (el) el.focus();
  };

  const onTabKeyDown = (e, index) => {
    const { key } = e;
    const lastIndex = tabLabels.length - 1;
    let nextIndex = index;

    if (key === "ArrowRight" || key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (index + 1) % tabLabels.length;
      focusTab(nextIndex);
    } else if (key === "ArrowLeft" || key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (index - 1 + tabLabels.length) % tabLabels.length;
      focusTab(nextIndex);
    } else if (key === "Home") {
      e.preventDefault();
      nextIndex = 0;
      focusTab(nextIndex);
    } else if (key === "End") {
      e.preventDefault();
      nextIndex = lastIndex;
      focusTab(nextIndex);
    } else if (key === "Enter" || key === " ") {
      // Activate selected tab
      e.preventDefault();
      setActiveTab(index);
      setAnnouncement(`${tabLabels[index]} tab selected`);
    }
  };

  const handleTabClick = (index) => {
    setActiveTab(index);
    setAnnouncement(`${tabLabels[index]} tab selected`);
  };

  // Live region for dynamic announcements (e.g., form submission, tab changes)
  const [announcement, setAnnouncement] = useState("");

  // Simple form state for demonstration
  const [form, setForm] = useState({ name: "", email: "", topic: "", subscribe: false });

  const updateForm = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Announce submission result
    setAnnouncement("Form submitted successfully.");
  };

  return (
    <div>
      {/* Inline styles to ensure visible focus and adequate contrast */}
      <style>{`
        :root { color-scheme: light dark; }
        body { background: #ffffff; color: #111111; }
        :focus { outline: 3px solid #005fcc; outline-offset: 2px; }
        .skip-link { position: absolute; left: -999px; top: -999px; }
        .skip-link:focus { left: 8px; top: 8px; background: #ffffff; color: #000000; padding: 8px 12px; border: 2px solid #005fcc; z-index: 1000; }
        header, nav, main, footer { padding: 12px; }
        nav a { color: #005fcc; text-decoration: underline; }
        button, a, input, select, textarea { font-size: 1rem; }
        button { background: #005fcc; color: #ffffff; border: 2px solid #0047b2; padding: 8px 12px; border-radius: 4px; }
        button:hover { background: #0047b2; }
        button:disabled { background: #cccccc; color: #333333; }
        .tablist { display: flex; gap: 8px; margin-bottom: 12px; }
        .tabpanel { border: 1px solid #d0d0d0; padding: 12px; border-radius: 4px; }
        label { display: inline-block; margin: 8px 0 4px; font-weight: 600; }
        input, select { display: block; width: 100%; max-width: 420px; padding: 8px; border: 2px solid #555555; border-radius: 4px; }
        .visually-hidden { position: absolute !important; height: 1px; width: 1px; overflow: hidden; clip: rect(1px, 1px, 1px, 1px); white-space: nowrap; }
      `}</style>

      {/* Skip link to bypass repeated content */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Landmarks: header/banner */}
      <header role="banner">
        <h1>Home</h1>
        <p id="site-tagline">Accessible React Home route</p>
      </header>

      {/* Landmarks: navigation */}
      <nav aria-label="Primary">
        <ul>
          <li><a href="#overview" aria-describedby="site-tagline">Go to Overview section</a></li>
          <li><a href="#details" aria-describedby="site-tagline">Go to Details section</a></li>
        </ul>
      </nav>

      {/* Landmarks: main */}
      <main id="main-content" role="main">
        {/* Headings hierarchy starts with h1 above, use h2/h3 below */}
        <section aria-labelledby="tabs-heading">
          <h2 id="tabs-heading">Content tabs</h2>

          {/* Proper ARIA tabs pattern */}
          <div
            className="tablist"
            role="tablist"
            aria-label="Content sections"
          >
            {tabLabels.map((label, index) => (
              <button
                key={label}
                ref={tabRefs[index]}
                role="tab"
                id={`tab-${index}`}
                aria-controls={`panel-${index}`}
                aria-selected={activeTab === index}
                tabIndex={activeTab === index ? 0 : -1}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                onClick={() => handleTabClick(index)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <div
            id="overview"
            role="tabpanel"
            aria-labelledby="tab-0"
            hidden={activeTab !== 0}
            className="tabpanel"
          >
            <h3>Overview</h3>
            <p>
              This area provides a brief summary of the page content.
            </p>
            <p>
              Learn more at
              {" "}
              <a href="https://www.w3.org/WAI/" target="_blank" rel="noreferrer" aria-label="Open W3C Web Accessibility Initiative in a new tab">
                W3C WAI Accessibility
              </a>
              .
            </p>
          </div>

          <div
            id="details"
            role="tabpanel"
            aria-labelledby="tab-1"
            hidden={activeTab !== 1}
            className="tabpanel"
          >
            <h3>Details</h3>
            <p>
              Detailed information and controls for the Home route.
            </p>

            {/* Example form with explicit labels */}
            <form onSubmit={onSubmit} aria-labelledby="details-form-heading">
              <h4 id="details-form-heading" className="visually-hidden">Provide your details</h4>

              <p id="formHelp">All fields are optional unless marked required.</p>

              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={updateForm}
                aria-describedby="formHelp"
                placeholder="e.g., Jane Doe"
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateForm}
                aria-describedby="formHelp"
                placeholder="name@example.com"
              />

              <label htmlFor="topic">Topic</label>
              <select
                id="topic"
                name="topic"
                value={form.topic}
                onChange={updateForm}
                aria-describedby="formHelp"
              >
                <option value="">Select a topic</option>
                <option value="accessibility">Accessibility</option>
                <option value="performance">Performance</option>
                <option value="ui">UI/UX</option>
              </select>

              <div>
                <input
                  id="subscribe"
                  name="subscribe"
                  type="checkbox"
                  checked={form.subscribe}
                  onChange={updateForm}
                  aria-describedby="formHelp"
                />
                <label htmlFor="subscribe">Subscribe to updates</label>
              </div>

              <div style={{ marginTop: 12 }}>
                <button type="submit" aria-label="Submit form">Submit</button>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", email: "", topic: "", subscribe: false });
                    setAnnouncement("Form cleared.");
                  }}
                  aria-label="Clear form"
                  style={{ marginLeft: 8 }}
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Live region for dynamic messages */}
        <div role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
          {announcement}
        </div>
      </main>

      {/* Landmarks: footer */}
      <footer role="contentinfo">
        <p>© 2025 Accessible Home. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
