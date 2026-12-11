import { useState } from 'react';
import { ArrowUpRight, Compass, ExternalLink, Globe, MapPin, Radio, Star } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import './ContrarianFounderTemplate.css';

export default function ContrarianFounderTemplate({ profile }) {
  const [formState, setFormState] = useState({ name: '', email: '', note: '', sent: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.email.trim()) return;
    setFormState((s) => ({ ...s, sent: true }));
  };

  return (
    <div className="cf-root">
      {/* Single-Row Warm Cream Header */}
      <header className="cf-header">
        <div className="cf-wrap cf-header-inner">
          <a href="#top" className="cf-brand" aria-label={profile.name}>
            <span className="cf-monogram">{profile.monogram}</span>
            <span className="cf-wordmark">{profile.uppercaseName}</span>
          </a>

          <nav className="cf-nav" aria-label="Main navigation">
            <a href="#about">ABOUT</a>
            <a href="#trials">THE TRIALS</a>
            <a href="#connect">CONNECT</a>
            <a href={profile.contact.website} target="_blank" rel="noreferrer">
              Solstice Series
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero: 2-Column Split Editorial + Square Visual */}
        <section className="cf-hero">
          <div className="cf-wrap cf-hero-grid">
            <div className="cf-hero-copy">
              <div className="cf-eyebrow">{profile.hero.eyebrow}</div>
              <h1>{profile.hero.headline}</h1>
              <p>{profile.hero.p1}</p>
              <p>{profile.hero.p2}</p>
              <div className="cf-hero-actions">
                <a href={profile.hero.ctaHref} className="cf-btn-red">
                  {profile.hero.ctaLabel}
                </a>
              </div>
            </div>

            <div className="cf-hero-media">
              <MediaFrame
                src={profile.hero.image}
                alt={profile.hero.imageAlt}
                fallbackTitle="Solstice Series"
                fallbackSub="Unsupported UK Ultra-Cycling Trials"
                aspectRatio="1 / 1"
                rounded="16px"
              />
            </div>
          </div>
        </section>

        {/* Section 1: White Rounded Flagship Spotlight Card */}
        <section className="cf-section-tight">
          <div className="cf-wrap">
            <article className="cf-spotlight-card">
              <div className="cf-spotlight-media">
                <MediaFrame
                  src={profile.spotlight.image}
                  alt={profile.spotlight.imageAlt}
                  fallbackTitle="Solstice Sprint"
                  fallbackSub="1,000km · Warwick Loop"
                  aspectRatio="4 / 3"
                  rounded="12px"
                />
              </div>

              <div className="cf-spotlight-copy">
                <div className="cf-eyebrow">{profile.spotlight.badge}</div>
                <h2>{profile.spotlight.title}</h2>
                <p>{profile.spotlight.subtitle}</p>
                <div className="cf-spotlight-meta">{profile.spotlight.meta}</div>
                <a
                  href={profile.spotlight.ctaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cf-btn-red"
                >
                  {profile.spotlight.ctaLabel} <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Section 2: Bio & Social Proof + Dark Charcoal Stats Bar */}
        <section id="about" className="cf-section">
          <div className="cf-wrap cf-bio-grid">
            <div className="cf-bio-media">
              <MediaFrame
                src={profile.bio.image}
                alt={profile.bio.imageAlt}
                fallbackTitle="Equinox Omniloop"
                fallbackSub="Cotswolds · Ashton Keynes"
                aspectRatio="4 / 5"
                rounded="16px"
              />
            </div>

            <div className="cf-bio-copy">
              <div className="cf-eyebrow">{profile.bio.eyebrow}</div>
              <h2>{profile.bio.title}</h2>
              {profile.bio.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <a href={profile.bio.ctaHref} className="cf-btn-dark-pill">
                {profile.bio.ctaLabel}
              </a>

              {/* Signature Dark Charcoal #252828 Stats Bar */}
              <div className="cf-stats-bar">
                <div className="cf-stats-head">{profile.bio.statsHeading}</div>
                <div className="cf-stats-grid">
                  {profile.bio.stats.map((s) => (
                    <div key={s.label} className="cf-stat-item">
                      <div className="cf-stat-val">{s.value}</div>
                      <div className="cf-stat-lbl">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 3-Column Trials Grid (Left Vertical Crimson Rule + Underlined Red CTA) */}
        <section id="trials" className="cf-section">
          <div className="cf-wrap">
            <h2 className="cf-center-h2">{profile.offersHeading}</h2>

            <div className="cf-offers-grid">
              {profile.offers.map((offer) => (
                <article key={offer.title} className="cf-offer-card">
                  <MediaFrame
                    src={offer.image}
                    alt={offer.title}
                    fallbackTitle={offer.title}
                    fallbackSub={offer.season}
                    aspectRatio="16 / 10"
                    rounded="12px"
                  />

                  <div className="cf-offer-body">
                    <div className="cf-offer-season">{offer.season}</div>
                    <h3>{offer.title}</h3>
                    <p>{offer.summary}</p>
                    <a
                      href={offer.url}
                      target="_blank"
                      rel="noreferrer"
                      className="cf-red-underline-link"
                    >
                      {offer.ctaLabel} <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Rounded Dark Charcoal Press & Coverage Band */}
        <section className="cf-section-tight">
          <div className="cf-wrap">
            <div className="cf-press-band">
              <div className="cf-press-eyebrow">{profile.press.eyebrow}</div>
              <div className="cf-press-label">{profile.press.label}</div>
              <div className="cf-press-tiles">
                {profile.press.outlets.map((outlet) => (
                  <div key={outlet} className="cf-press-tile">
                    {outlet}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Pure Black Full-Width Feature Banner -> Cream Split Showcase */}
        <section id="perseids" className="cf-feature-wrap">
          <div className="cf-black-banner">
            <div className="cf-wrap cf-black-banner-inner">
              <div className="cf-banner-kicker">{profile.featureBanner.bannerSub}</div>
              <div className="cf-mega-word">{profile.featureBanner.megaWord}</div>
            </div>
          </div>

          <div className="cf-wrap cf-feature-split">
            <div className="cf-feature-copy">
              <h2>{profile.featureBanner.title}</h2>
              <p>{profile.featureBanner.description}</p>
              <blockquote className="cf-feature-quote">{profile.featureBanner.quote}</blockquote>

              <div className="cf-feature-actions">
                <a
                  href={profile.featureBanner.ctaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cf-btn-dark-pill"
                >
                  {profile.featureBanner.ctaLabel}
                </a>
                <div className="cf-badges-row">
                  <a
                    href={profile.contact.eventrac}
                    target="_blank"
                    rel="noreferrer"
                    className="cf-platform-badge"
                  >
                    <Star size={14} /> Eventrac · 4.9 / 5
                  </a>
                  <a
                    href={profile.contact.dotwatcher}
                    target="_blank"
                    rel="noreferrer"
                    className="cf-platform-badge"
                  >
                    <Radio size={14} /> DotWatcher Live
                  </a>
                </div>
              </div>
            </div>

            {/* Overlapping Dark Tracker & Rider Reviews Phone Mockup */}
            <div className="cf-phone-mockup">
              <div className="cf-phone-notch" />
              <div className="cf-phone-screen">
                <div className="cf-phone-eyebrow">
                  <Compass size={14} /> SOLSTICE SERIES PASSES
                </div>
                <div className="cf-phone-title">4 Seasons → Perseids Prime 2029</div>
                <div className="cf-phone-passes">
                  <span>01 · Solstice Alleycat (Winter)</span>
                  <span>02 · Equinox Omniloop (Spring)</span>
                  <span>03 · Solstice Sprint (Summer)</span>
                  <span>04 · Equinox Sun Race (Autumn)</span>
                </div>
                <div className="cf-phone-reviews">
                  {profile.featureBanner.reviews.map((rev) => (
                    <div key={rev.rider} className="cf-phone-review-item">
                      <p>{rev.text}</p>
                      <small>— {rev.rider} · Eventrac Verified Rider</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: 2x3 Photo Collage Grid */}
        <section className="cf-section">
          <div className="cf-wrap">
            <div className="cf-collage-grid">
              {profile.collage.map((item) => (
                <figure key={item.caption} className="cf-collage-item">
                  <MediaFrame
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.caption}
                    aspectRatio="4 / 3"
                    rounded="12px"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Partner / Rider Connection Card */}
        <section id="connect" className="cf-section-tight">
          <div className="cf-wrap">
            <div className="cf-connect-card">
              <div>
                <div className="cf-eyebrow">PARTNERSHIPS · BRAND RIDES · MEDIA</div>
                <h2>Ride, Partner, Or Build A Route With Liam</h2>
                <p>
                  For brand endurance partnerships, custom UK ultra route architecture, press &amp; podcast appearances,
                  or Solstice Series rider enquiries, drop a direct note below.
                </p>
                <div className="cf-connect-links">
                  <span>
                    <MapPin size={15} /> {profile.location}
                  </span>
                  <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} /> LinkedIn Profile
                  </a>
                  <a href={profile.contact.website} target="_blank" rel="noreferrer">
                    <Globe size={15} /> solsticeseries.cc
                  </a>
                </div>
              </div>

              <div>
                {formState.sent ? (
                  <div className="cf-sent-box">
                    <strong>Message sent to Liam Pegram.</strong> Thanks for getting in touch — you can also follow
                    upcoming trials at{' '}
                    <a href={profile.contact.website} target="_blank" rel="noreferrer">
                      solsticeseries.cc
                    </a>
                    .
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="cf-form">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell Liam about your ride, brand partnership, or enquiry..."
                      value={formState.note}
                      onChange={(e) => setFormState((s) => ({ ...s, note: e.target.value }))}
                    />
                    <button type="submit" className="cf-btn-red">
                      SEND MESSAGE
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Warm Cream Multi-Column Footer */}
      <footer className="cf-footer">
        <div className="cf-wrap">
          <div className="cf-footer-grid">
            <div>
              <a href="#top" className="cf-brand">
                <span className="cf-monogram">{profile.monogram}</span>
                <span className="cf-wordmark">{profile.uppercaseName}</span>
              </a>
              <p className="cf-footer-sub">
                Founder &amp; Route Architect, Solstice Series (WrongWay Ltd) · Warwick, United Kingdom.
              </p>
            </div>

            <div className="cf-footer-col">
              <a href="#about">About</a>
              <a href="#trials">The Trials</a>
              <a href="#perseids">Perseids Prime</a>
            </div>

            <div className="cf-footer-col">
              <a href={profile.contact.dotwatcher} target="_blank" rel="noreferrer">
                DotWatcher
              </a>
              <a href={profile.contact.eventrac} target="_blank" rel="noreferrer">
                Eventrac
              </a>
              <a href="#connect">Connect</a>
            </div>

            <div className="cf-footer-socials">
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cf-social-circle"
                aria-label="LinkedIn"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href={profile.contact.website}
                target="_blank"
                rel="noreferrer"
                className="cf-social-circle"
                aria-label="Solstice Series Website"
              >
                <Globe size={16} />
              </a>
              <a
                href={profile.contact.dotwatcher}
                target="_blank"
                rel="noreferrer"
                className="cf-social-circle"
                aria-label="DotWatcher Tracking"
              >
                <Radio size={16} />
              </a>
            </div>
          </div>

          <div className="cf-footer-bottom">
            <span>© {new Date().getFullYear()} Liam Pegram · Solstice Series · WrongWay Ltd</span>
            <span>Warwick, Warwickshire, UK</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
