import './App.css'

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <div className="logo-mark">T</div>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#community">Community</a>
          <a href="#security">Security</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className="nav-cta">Get the app</button>
      </header>

      <main className="page-main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">TRUSTWORTHY APP · BUILT FOR COMMUNITY</p>
            <h1>
              The safest way
              <br />
              to grow your community.
            </h1>
            <p className="hero-subtitle">
              A privacy-first app where neighbors, clubs, and creators can share
              what matters without the noise, tracking, or dark patterns.
            </p>

            <div className="hero-ctas">
              <button className="primary-cta">Download for iOS</button>
              <button className="secondary-cta">Download for Android</button>
            </div>

            <div className="trust-row">
              <div className="rating">
                <div className="stars" aria-hidden="true">
                  ★★★★★
                </div>
                <p>
                  4.9 average rating ·{' '}
                  <span className="muted">12,000+ trusted communities</span>
                </p>
              </div>
              <div className="badges">
                <span>End‑to‑end encrypted</span>
                <span>No ads · No tracking</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="pill pill-primary">New post · Gardening Club</div>
                <div className="card-preview">
                  <p className="card-title">Sunday meetup confirmed 🌱</p>
                  <p className="card-body">
                    Share updates, photos, and plans with just the people who
                    need to see them.
                  </p>
                </div>
                <div className="pill pill-secondary">Trusted by your neighbors</div>
                <div className="avatars-row">
                  <span className="avatar-circle" />
                  <span className="avatar-circle" />
                  <span className="avatar-circle" />
                  <span className="avatar-more">+24</span>
                </div>
              </div>
            </div>
            <div className="hero-glow" />
          </div>
        </section>

        <section id="features" className="section section-grid">
          <div className="section-header">
            <h2>Built for real communities, not engagement metrics.</h2>
            <p>
              Every interaction is designed to feel calm, human, and respectful.
              You&apos;re always in control of what you share and who can see it.
            </p>
          </div>
          <div className="grid">
            <article className="feature-card">
              <h3>Private by default</h3>
              <p>
                Create spaces that are invite-only, with granular controls for
                roles, channels, and events.
              </p>
            </article>
            <article className="feature-card">
              <h3>Signals, not noise</h3>
              <p>
                A simple, chronological feed that prioritizes context over
                dopamine-driven notifications.
              </p>
            </article>
            <article className="feature-card">
              <h3>Simple event flows</h3>
              <p>
                RSVPs, reminders, and follow-up threads that keep everyone in
                sync without endless chats.
              </p>
            </article>
            <article className="feature-card">
              <h3>Works across groups</h3>
              <p>
                Keep family, neighborhood, and interest groups in one app—without
                ever crossing the streams.
              </p>
            </article>
          </div>
        </section>

        <section id="community" className="section section-highlight">
          <div className="section-content">
            <h2>Designed with communities, not just for them.</h2>
            <p>
              From co-ops to classrooms, hundreds of communities shaped how the
              app works, what data it collects, and how moderation tools behave.
            </p>
            <div className="stats-row">
              <div>
                <p className="stat-number">+120K</p>
                <p className="stat-label">Members onboarded safely</p>
              </div>
              <div>
                <p className="stat-number">98%</p>
                <p className="stat-label">Retention after 3 months</p>
              </div>
              <div>
                <p className="stat-number">24/7</p>
                <p className="stat-label">Human support, no bots</p>
              </div>
            </div>
          </div>
        </section>

        <section id="security" className="section section-muted">
          <div className="section-header">
            <h2>Trust is a feature, not a footer link.</h2>
            <p>
              Clear policies, transparent data practices, and independently
              reviewed security so you don&apos;t have to read between the lines.
            </p>
          </div>
          <div className="grid">
            <article className="feature-card compact">
              <h3>End‑to‑end encryption</h3>
              <p>Messages, photos, and files stay between you and your people.</p>
            </article>
            <article className="feature-card compact">
              <h3>Open, readable terms</h3>
              <p>No dark patterns, no surprise fees, and no selling of your data.</p>
            </article>
            <article className="feature-card compact">
              <h3>Independent audits</h3>
              <p>Regular reviews by third‑party security teams keep us honest.</p>
            </article>
          </div>
        </section>

        <section id="faq" className="section section-faq">
          <h2>Questions, answered simply.</h2>
          <div className="faq-list">
            <details>
              <summary>Is the app really free?</summary>
              <p>
                Yes. We offer paid tools for large organizations, but everyday
                communities use the app for free.
              </p>
            </details>
            <details>
              <summary>What data do you collect?</summary>
              <p>
                Only what&apos;s needed to keep your account secure and the app
                running. Your content is never sold or shared with advertisers.
              </p>
            </details>
            <details>
              <summary>Can I export my community data?</summary>
              <p>
                Yes. You can export messages, member lists, and events at any
                time in portable formats.
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="page-footer">
        <div className="footer-left">
          <div className="logo-mark small">T</div>
          <span className="muted">Trustworthy App · For real communities.</span>
        </div>
        <div className="footer-links">
          <a href="#security">Privacy</a>
          <a href="#security">Security</a>
          <a href="#faq">Support</a>
        </div>
      </footer>
    </div>
  )
}

export default App
