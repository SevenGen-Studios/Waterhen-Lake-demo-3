const Arrow = () => <span aria-hidden="true">↗</span>;

const tasks = [
  ["HO", "Housing", "Applications & repairs"],
  ["FR", "Forms", "Documents & requests"],
  ["HL", "Health", "Clinic & wellness"],
  ["ED", "Education", "Students & funding"],
  ["JB", "Jobs", "Careers & contracts"],
  ["CT", "Contacts", "Departments & staff"],
];

const departments = [
  ["Housing & Public Works", "Housing applications, repairs, infrastructure and community facilities."],
  ["Health & Wellness", "Clinic information, appointments, prevention and family wellness supports."],
  ["Education", "School information, student services and post-secondary assistance."],
  ["Family Services", "Family programming, social development and community supports."],
  ["Lands & Resources", "Lands administration, environmental stewardship and community planning."],
  ["Band Administration", "Leadership information, general inquiries, records and Band Office services."],
];

export default function Home() {
  return (
    <main>
      <div className="concept-bar"><span>Concept 03 · SevenGen Studios</span><strong>Independent design demonstration — not an official Nation website</strong></div>

      <header className="topbar" id="top">
        <a className="brand" href="#top" aria-label="Waterhen Lake First Nation concept home">
          <img src="https://www.mltc.net/wp-content/uploads/2019/12/WLFN.jpg" alt="Waterhen Lake First Nation emblem" />
          <span><b>Waterhen Lake</b><small>First Nation · Member portal</small></span>
        </a>
        <nav aria-label="Primary navigation"><a href="#notices">Notices</a><a href="#services">Services</a><a href="#documents">Documents</a><a href="#community">Community</a></nav>
        <a className="contact-button" href="#contact">Contact office <Arrow /></a>
        <details className="mobile-menu"><summary>Menu</summary><div><a href="#notices">Notices</a><a href="#services">Services</a><a href="#documents">Documents</a><a href="#community">Community</a><a href="#contact">Contact</a></div></details>
      </header>

      <section className="portal-home">
        <div className="portal-heading">
          <p className="kicker">Sîkîp Sâkahikan · Community information hub</p>
          <h1>What can we help you find?</h1>
          <form className="site-search" role="search">
            <label className="sr-only" htmlFor="community-search">Search community information</label>
            <input id="community-search" type="search" placeholder="Search services, forms, notices and contacts" />
            <button type="submit">Search</button>
          </form>
          <div className="search-suggestions"><span>Popular:</span><a href="#services">housing application</a><a href="#documents">post-secondary form</a><a href="#notices">community notices</a></div>
        </div>

        <aside className="latest-card">
          <div className="card-label"><span className="pin-dot" /> Latest community notice</div>
          <p>Priority placeholder · Date to be confirmed</p>
          <h2>Important information would be pinned here for every member to see.</h2>
          <small>Official details would be published only after approval from a Waterhen Lake administrator.</small>
          <a href="#notices">Read all notices <span>→</span></a>
        </aside>

        <div className="status-bar">
          <div><span className="status-dot" /><p><small>Community status</small><strong>No active emergency notice</strong></p></div>
          <div className="status-meta"><span>Band Office</span><a href="tel:+13062366717">306-236-6717</a></div>
          <a href="#contact">Emergency information <span>→</span></a>
        </div>
      </section>

      <section className="task-section" aria-labelledby="tasks-title">
        <div className="section-heading"><div><p className="eyebrow">Common tasks</p><h2 id="tasks-title">Start with what you need.</h2></div><p>Direct routes to the information members use most—without digging through menus or old posts.</p></div>
        <div className="task-grid">
          {tasks.map(([code, title, copy]) => <a href={title === "Forms" ? "#documents" : title === "Jobs" ? "#opportunities" : "#services"} className="task-card" key={title}><span>{code}</span><div><h3>{title}</h3><p>{copy}</p></div><b aria-hidden="true">→</b></a>)}
        </div>
      </section>

      <section className="information-grid" id="notices">
        <div className="notice-feed">
          <div className="panel-heading"><div><p className="eyebrow">Notices & deadlines</p><h2>Latest updates</h2></div><a href="#contact">View archive <Arrow /></a></div>
          <article className="feed-item priority"><div><span>Priority</span><small>Date placeholder</small></div><h3>Featured community announcement placeholder</h3><p>Approved summaries, deadlines and contact information would appear here.</p><a href="#contact">Open notice →</a></article>
          <article className="feed-item"><div><span>Programs</span><small>Date placeholder</small></div><h3>Program applications and upcoming registration dates</h3><a href="#contact">View information →</a></article>
          <article className="feed-item"><div><span>Employment</span><small>Open listings</small></div><h3>Current jobs and procurement opportunities</h3><a href="#opportunities">View opportunities →</a></article>
        </div>

        <aside className="right-rail">
          <section className="calendar-card"><div className="panel-heading compact"><div><p className="eyebrow">Community calendar</p><h2>Coming up</h2></div><span>AUG</span></div><div className="event"><strong>—</strong><p><b>Community event placeholder</b><small>Time and location to be confirmed</small></p></div><div className="event"><strong>—</strong><p><b>Program deadline placeholder</b><small>Department details to be confirmed</small></p></div><a href="#contact">Open full calendar <Arrow /></a></section>
          <section className="connected-card"><span className="connected-icon">f</span><div><p className="eyebrow">Connected updates</p><h3>Official Facebook posts, in one trusted feed.</h3><p>With administrator authorization, approved community posts could automatically appear here and remain searchable.</p><span className="integration-status"><i /> Connection demonstration</span></div></section>
        </aside>
      </section>

      <section className="services" id="services">
        <div className="services-intro"><p className="eyebrow light">Service directory</p><h2>Find the right department.</h2><p>Each service page could hold contacts, eligibility, application steps, downloadable forms and current program notices.</p></div>
        <div className="department-list">
          {departments.map(([title, copy], index) => <a href="#contact" className="department" key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div><b aria-hidden="true">↗</b></a>)}
          <small>Representative department names and descriptions require Nation review.</small>
        </div>
      </section>

      <section className="documents" id="documents">
        <div className="section-heading"><div><p className="eyebrow">Documents centre</p><h2>Forms without the runaround.</h2></div><p>A searchable home for current applications, policies and program documents—with version dates so members know they have the right form.</p></div>
        <div className="document-grid"><article><span>PDF</span><div><small>Housing · Updated date</small><h3>Housing application</h3><p>Official file would be supplied by the department.</p></div><a href="#contact">Download ↓</a></article><article><span>PDF</span><div><small>Education · Updated date</small><h3>Post-secondary funding form</h3><p>Official file would be supplied by the department.</p></div><a href="#contact">Download ↓</a></article><article><span>PDF</span><div><small>Administration · Updated date</small><h3>General request form</h3><p>Official file would be supplied by the department.</p></div><a href="#contact">Download ↓</a></article></div>
      </section>

      <section className="community" id="community">
        <figure><img src="https://waterhendevelopment.ca/s/cdn/v1.0/i/m?methods=crop%2C8.68%25%2C0%25%2C80%25%2C100%25%7Cresize%2C1000%2C5000&url=https%3A%2F%2Fstorage.googleapis.com%2Fproduction-constantcontact-v1-0-6%2F476%2F865476%2FB1pBnPAr%2Febff8b9147c747168a15c0bc8b71d425" alt="Waterhen Lake First Nation community gathering" /><figcaption>Waterhen Lake First Nation community gathering · Development LP</figcaption></figure>
        <div className="community-copy"><p className="eyebrow light">Our Nation</p><h2>Community information, told by the community.</h2><p>Waterhen Lake First Nation is a Cree Nation in Treaty 6 territory. A complete site would give the Nation dedicated space for its history, language, leadership, lands and long-term priorities—in its own approved words.</p><div className="facts"><div><span>Treaty</span><strong>6</strong></div><div><span>Adhesion</span><strong>1921</strong></div><div><span>Reserve</span><strong>Waterhen 130</strong></div></div><small>Public-source facts are illustrative and subject to Nation confirmation.</small></div>
      </section>

      <section className="opportunities" id="opportunities">
        <div><p className="eyebrow">Community-owned growth</p><h2>Jobs, business and opportunity.</h2></div>
        <div className="opportunity-links"><a href="#contact"><span>Careers</span><b>Current community jobs</b><Arrow /></a><a href="#contact"><span>Procurement</span><b>Contracts and tenders</b><Arrow /></a><a href="#contact"><span>Enterprise</span><b>Nation-owned businesses</b><Arrow /></a></div>
        <aside><small>Public information layer</small><strong>Powered by openband</strong><p>Public financial, community and economic information can support verified pages without repeatedly rebuilding the same data.</p><a href="https://openband.ca">Visit openband.ca <Arrow /></a></aside>
      </section>

      <section className="contact" id="contact"><div><p className="eyebrow">Contact directory</p><h2>Reach the right person.</h2></div><div className="contact-grid"><div><small>Band Office</small><a href="tel:+13062366717">306-236-6717</a></div><div><small>Mailing address</small><p>Box 9, Waterhen Lake, SK S0M 3B0</p></div><a className="directions" href="https://www.google.com/maps/search/?api=1&query=Waterhen+Lake+First+Nation+Saskatchewan">Get directions <Arrow /></a></div></section>

      <footer><div className="footer-brand"><img src="https://www.mltc.net/wp-content/uploads/2019/12/WLFN.jpg" alt="" /><strong>Waterhen Lake First Nation</strong></div><p>This independent concept uses public-source information and representative placeholders. It is not an official Nation website. All content and services require authorized review.</p><div className="studio"><small>Community portal concept by</small><strong>SevenGen Studios</strong><a href="https://openband.ca">Powered by openband.ca <Arrow /></a></div></footer>
    </main>
  );
}
