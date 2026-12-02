import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import heroDoor from "@/assets/door-hero.jpg.asset.json";
import oakPanelDoor from "@/assets/oak-panel-door.jpeg.asset.json";
import oakDoorHallway from "@/assets/oak-door-hallway.jpeg.asset.json";
import doubleGlazedDoors from "@/assets/double-glazed-doors.jpg.asset.json";
import paneledDoors from "@/assets/paneled-doors.jpeg.asset.json";
import fittedWardrobe from "@/assets/fitted-wardrobe.jpeg.asset.json";
import storageCabinet from "@/assets/storage-cabinet.jpeg.asset.json";

const services = [
  {
    number: "01",
    title: "Handmade & fitted kitchens",
    description: "Thoughtful layouts, careful fitting and a finish made around your room.",
  },
  {
    number: "02",
    title: "Built-in wardrobes & alcove units",
    description: "Useful storage designed to follow the lines of your home, even under a slope.",
  },
  {
    number: "03",
    title: "Oak & interior door hanging",
    description: "A measured fit, balanced reveals and hardware set neatly into place.",
  },
  {
    number: "04",
    title: "Skirting, architraves & flooring",
    description: "Crisp edges and considered transitions that finish a room properly.",
  },
  {
    number: "05",
    title: "Precision furniture assembly",
    description: "Cabinets and furniture assembled carefully, square and ready to use.",
  },
];

const materials = [
  { texture: "material-oak", name: "Solid European oak", note: "Natural grain" },
  { texture: "material-painted", name: "Painted Shaker MDF", note: "Quiet colour" },
  { texture: "material-walnut", name: "Walnut veneer", note: "Deep character" },
  { texture: "material-brass", name: "Brass hardware", note: "Fine detail" },
];

const projects = [
  {
    image: oakPanelDoor.url,
    alt: "Natural oak panel door prepared for fitting",
    title: "Oak panel door",
    detail: "Door hanging · clean vertical grain",
    size: "project-tall",
  },
  {
    image: fittedWardrobe.url,
    alt: "Floor-to-ceiling fitted wardrobe beneath a sloping ceiling",
    title: "Sloped-ceiling wardrobe",
    detail: "Bespoke storage · made to measure",
    size: "project-wide",
  },
  {
    image: doubleGlazedDoors.url,
    alt: "Pair of glazed oak interior doors in a living room",
    title: "Glazed oak double doors",
    detail: "Interior doors · natural finish",
    size: "project-square",
  },
  {
    image: paneledDoors.url,
    alt: "Oak panel doors installed in a home interior",
    title: "Oak panel door set",
    detail: "Joinery detail · traditional panels",
    size: "project-square",
  },
  {
    image: storageCabinet.url,
    alt: "Compact painted storage cabinet with fitted handles",
    title: "Made-to-fit storage",
    detail: "Furniture assembly · tidy proportions",
    size: "project-square",
  },
  {
    image: oakDoorHallway.url,
    alt: "Oak doors fitted along a bright hallway",
    title: "Oak door hallway",
    detail: "Door hanging · considered from end to end",
    size: "project-wide",
  },
];

const reviews = [
  {
    name: "Hamza I.",
    project: "Bespoke counter & worktop",
    quote:
      "Very pleased with the counter built for us. The workmanship is excellent, with a neat finish and a lovely worktop that fits the space perfectly.",
  },
  {
    name: "Fizah Iqbal",
    project: "Kitchen fitting & flooring",
    quote:
      "The work was incredibly quick without compromising on quality. Everything was done flawlessly, with real attention to detail and professionalism.",
  },
  {
    name: "Dave Kerr",
    project: "Front door replacement",
    quote:
      "Muhammad came at short notice to fit a new front door. He was polite, clean and careful throughout. Great service.",
  },
  {
    name: "Frank Kennedy",
    project: "Skirting & picture rail",
    quote:
      "Muhammed fitted new skirting board and picture rail. He is a nice guy, does a first-class job, and I would recommend him.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EJM Carpentry & Joinery | Leeds & West Yorkshire" },
      {
        name: "description",
        content:
          "Bespoke joinery, fitted kitchens, wardrobes and precision carpentry by EJM in Leeds and across West Yorkshire.",
      },
      { property: "og:title", content: "EJM Carpentry & Joinery | Leeds" },
      {
        property: "og:description",
        content:
          "Made-to-measure kitchens, wardrobes, doors and interior carpentry across Leeds and West Yorkshire.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="site-shell">
      <header className="site-header">
        <div className="header-inner page-wrap">
          <a className="brand-lockup" href="#top" aria-label="EJM Carpentry and Joinery home">
            <span className="brand-monogram">EJM</span>
            <span className="brand-copy">
              <strong>EJM Carpentry & Joinery</strong>
              <small>Leeds · West Yorkshire</small>
            </span>
          </a>

          <nav className="primary-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
            <a href="#areas">Areas</a>
          </nav>

          <div className="header-actions">
            <a className="whatsapp-link" href="https://wa.me/447340423540" target="_blank" rel="noreferrer">
              <span className="whatsapp-mark">WA</span>
              <span>+44 7340 423540</span>
            </a>
            <Button asChild size="lg" className="button-primary header-quote">
              <a href="#contact">
                Request a Quote <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section page-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-rating">
              <span className="rating-dot" aria-hidden="true" />
              <span>9.74 / 10 rated · 129+ verified Leeds reviews</span>
            </div>
            <p className="eyebrow">Bespoke work, made for your home</p>
            <h1 id="hero-title">Bespoke Joinery, Fitted Kitchens & Precision Carpentry Across Leeds</h1>
            <p className="hero-description">
              Made-to-measure craftsmanship, a tidy finish and a direct, hands-on service—without the
              middleman mark-up.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="button-primary">
                <a href="#contact">
                  Get a Free Quote <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="button-outline">
                <a href="#work">
                  View Recent Projects <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="hero-footnote">
              <span>EST. LEEDS</span>
              <span className="footnote-rule" aria-hidden="true" />
              <span>WEST YORKSHIRE</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                className="hero-image"
                src={heroDoor.url}
                alt="Oak panel door with clean joinery and fitted hardware"
                fetchPriority="high"
              />
              <span className="hero-image-index">EJM / DETAIL 001</span>
              <div className="craftsmanship-badge">
                <span>Craftsmanship spec</span>
                <strong>TRUE · PLUMB · SQUARE</strong>
                <small>Measured for the room</small>
              </div>
            </div>
            <div className="image-measurement">
              <span>OAK / INTERIOR</span>
              <span className="measurement-ticks" aria-hidden="true" />
              <span>LEEDS · UK</span>
            </div>
          </div>
        </section>

        <section id="areas" className="materials-band" aria-labelledby="materials-title">
          <div className="materials-inner page-wrap">
            <div className="materials-heading">
              <p className="eyebrow eyebrow-on-dark">Materials & finish</p>
              <h2 id="materials-title">A considered choice of detail.</h2>
            </div>
            <div className="materials-list">
              {materials.map((material, index) => (
                <div className="material-item" key={material.name}>
                  <span className={`material-swatch ${material.texture}`} aria-hidden="true" />
                  <span className="material-copy">
                    <span className="material-index">0{index + 1} / 04</span>
                    <strong>{material.name}</strong>
                    <small>{material.note}</small>
                  </span>
                </div>
              ))}
            </div>
            <div className="coverage-line">
              <span>LOCAL COVERAGE</span>
              <strong>Leeds & West Yorkshire</strong>
              <span className="coverage-postcodes">LS1–LS29 · WF10 · WF16 · BD</span>
            </div>
          </div>
        </section>

        <section id="services" className="services-section page-wrap" aria-labelledby="services-title">
          <div className="section-heading service-heading">
            <div>
              <p className="eyebrow">01 — What we do</p>
              <h2 id="services-title">The right fit,<br />down to the last detail.</h2>
            </div>
            <p className="section-intro-copy">
              From a single door to a room shaped around storage, every job starts with the space
              itself.
            </p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <ArrowUpRight className="service-arrow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="finish-section" aria-labelledby="finish-title">
          <div className="finish-inner page-wrap">
            <div className="finish-copy">
              <p className="eyebrow eyebrow-on-dark">02 — Fit & finish</p>
              <h2 id="finish-title">From careful fitting to finished detail.</h2>
              <p>
                Clean lines, true edges and a finish that feels at home. The small decisions matter:
                how a door sits, where the grain falls, and how the room comes together.
              </p>
              <a className="text-link-on-dark" href="#work">
                Explore selected work <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="finish-photos">
              <figure className="finish-photo finish-photo-first">
                <div className="finish-image-wrap">
                  <img
                    src={oakPanelDoor.url}
                    alt="Oak panel door prepared for a careful fit"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span>01 / FIT</span>
                  <strong>Oak, ready for the opening</strong>
                </figcaption>
              </figure>
              <figure className="finish-photo finish-photo-second">
                <div className="finish-image-wrap">
                  <img
                    src={oakDoorHallway.url}
                    alt="Oak panel doors fitted along a hallway"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span>02 / IN POSITION</span>
                  <strong>A line that carries through</strong>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="work" className="projects-section page-wrap" aria-labelledby="projects-title">
          <div className="section-heading projects-heading">
            <div>
              <p className="eyebrow">03 — Selected work</p>
              <h2 id="projects-title">Made to fit.<br />Made to last.</h2>
            </div>
            <p className="section-intro-copy">
              A few details from recent doors, fitted storage and the work that brings a room into
              focus.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <figure className={`project-card ${project.size}`} key={project.title}>
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-image-number">0{index + 1}</span>
                </div>
                <figcaption>
                  <div>
                    <strong>{project.title}</strong>
                    <span>{project.detail}</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="reviews" className="reviews-section" aria-labelledby="reviews-title">
          <div className="reviews-inner page-wrap">
            <div className="section-heading reviews-heading">
              <div>
                <p className="eyebrow">04 — Homeowner notes</p>
                <h2 id="reviews-title">Good work speaks<br />for itself.</h2>
              </div>
              <div className="reviews-score">
                <strong>9.74<span>/10</span></strong>
                <span>129+ verified Leeds reviews</span>
              </div>
            </div>
            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <article className="review-card" key={review.name}>
                  <div className="review-card-top">
                    <span>JOB NOTE / 0{index + 1}</span>
                    <strong>10 / 10</strong>
                  </div>
                  <p className="review-project">{review.project}</p>
                  <blockquote>“{review.quote}”</blockquote>
                  <div className="review-author">
                    <strong>{review.name}</strong>
                    <span>Leeds · West Yorkshire</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section page-wrap" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="eyebrow">05 — Start a conversation</p>
            <h2 id="contact-title">Tell us what<br />you have in mind.</h2>
            <p>
              A new kitchen, a better use of space or a small finishing job—share the idea and the
              room it belongs to.
            </p>
            <div className="contact-person">
              <span className="contact-initials">MI</span>
              <span>
                <strong>Muhammad Ijaz</strong>
                <small>Carpentry & joinery · Leeds</small>
              </span>
            </div>
          </div>

          <div className="quote-panel">
            <div className="quote-panel-head">
              <span>ENQUIRY / EJM–01</span>
              <span className="quote-panel-mark" aria-hidden="true">●</span>
            </div>
            <div className="quote-fields" aria-label="Quote request preview">
              <label className="quote-field">
                <span>Name</span>
                <input aria-label="Name" placeholder="Your name" readOnly />
              </label>
              <label className="quote-field">
                <span>Leeds / WF postcode</span>
                <input aria-label="Leeds or West Yorkshire postcode" placeholder="Your postcode" readOnly />
              </label>
              <label className="quote-field quote-field-full">
                <span>Project type</span>
                <select aria-label="Project type" defaultValue="" disabled>
                  <option value="">Choose a project</option>
                  <option value="kitchen">Kitchen fitting</option>
                  <option value="wardrobe">Wardrobe or alcove unit</option>
                  <option value="doors">Doors and interior carpentry</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label className="quote-field quote-field-full">
                <span>A few details</span>
                <textarea aria-label="Project message" placeholder="Tell us about the space" readOnly rows={3} />
              </label>
              <Button disabled size="lg" className="button-primary quote-submit">
                Send Quote Request <ArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-wrap">
          <a className="footer-brand" href="#top">EJM <span>Carpentry & Joinery</span></a>
          <div className="footer-contact">
            <a href="tel:+447340423540"><Phone aria-hidden="true" /> +44 7340 423540</a>
            <span>Leeds, West Yorkshire, UK</span>
          </div>
          <p>Concept Preview Prepared for EJM Carpentry Joinery & Assembly Services Ltd.</p>
        </div>
      </footer>
    </div>
  );
}