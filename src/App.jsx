import { useEffect, useState } from "react";
import client from "./data/client";
import "./styles/global.css";

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label={`${client.name}, início`} onClick={() => setMenuOpen(false)}>
        <img className="brand-avatar" src={client.images.profile} alt="" />
        <span className="brand-copy"><strong>{client.name}</strong><small>{client.profession}</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
        {client.navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <a className="nav-cta" href="#contato" onClick={() => setMenuOpen(false)}>{client.headerCta}<ArrowIcon diagonal /></a>
      </nav>
    </header>
  );
}

function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}

function Hero() {
  const slides = client.hero.slides;
  const autoplayIntervalMs = client.hero.autoplayIntervalMs;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(() => (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));

  useEffect(() => {
    if (isPaused || slides.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveSlide((current) => (current + 1) % slides.length);
      }
    }, autoplayIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [activeSlide, autoplayIntervalMs, isPaused, slides.length]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };
  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section className="hero hero-carousel" id="inicio">
      <div className="hero-carousel-track" role="region" aria-roledescription="carrossel" aria-label="Fotos de casamentos celebrados por Felix">
        {slides.map((slide, index) => (
          <div
            className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${slides.length}: ${slide.label}`}
            aria-hidden={index !== activeSlide}
            key={slide.src}
          >
            <img src={slide.src} alt={slide.alt} style={{ objectPosition: slide.objectPosition }} fetchPriority={index === 0 ? "high" : undefined} />
          </div>
        ))}
      </div>
      <div className="hero-carousel-scrim" aria-hidden="true" />
      <div className="hero-carousel-content" data-reveal>
        <div className="hero-identity">
          <p className="eyebrow"><span className="eyebrow-line" />{client.profession}</p>
          <h1>{client.name}</h1>
          <p className="hero-description">{client.hero.identityPhrase}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#contato">{client.hero.primaryCta}<ArrowIcon /></a>
            <a className="text-link" href="#sobre">{client.hero.secondaryCta}<span className="play-icon">↓</span></a>
          </div>
        </div>
      </div>
      <div className="hero-carousel-controls" role="group" aria-label="Controles do carrossel">
        <button className="carousel-arrow" type="button" onClick={showPreviousSlide} aria-label="Foto anterior"><ArrowIcon /></button>
        <div className="carousel-pagination" role="group" aria-label="Escolher foto">
          {slides.map((slide, index) => (
            <button
              className={`carousel-dot${index === activeSlide ? " is-active" : ""}`}
              type="button"
              aria-label={`Mostrar foto ${index + 1}: ${slide.label}`}
              aria-pressed={index === activeSlide}
              onClick={() => setActiveSlide(index)}
              key={slide.src}
            />
          ))}
        </div>
        <span className="carousel-count" aria-live={isPaused ? "polite" : "off"}>{String(activeSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
        <button className="carousel-toggle" type="button" onClick={() => setIsPaused((paused) => !paused)} aria-pressed={isPaused} aria-label={isPaused ? "Retomar carrossel" : "Pausar carrossel"}>
          {isPaused ? "Reproduzir" : "Pausar"}
        </button>
        <button className="carousel-arrow" type="button" onClick={showNextSlide} aria-label="Próxima foto"><span className="carousel-arrow-next"><ArrowIcon /></span></button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell section-pad" id="sobre">
      <div className="section-kicker" data-reveal><span>01</span><span className="kicker-rule" />{client.about.kicker}</div>
      <div className="about-grid">
        <div className="about-heading" data-reveal><h2>{client.about.title}<em>{client.about.highlight}</em></h2></div>
        <div className="about-copy" data-reveal>
          <p className="lead-copy">{client.about.intro}</p><p>{client.about.description}</p>
          <a className="text-link" href="#contato">{client.about.linkLabel}<ArrowIcon /></a>
        </div>
      </div>
      <div className="values-row">
        {client.values.map((value, index) => <article className="value-card" data-reveal key={value.title}><span className="value-index">0{index + 1}</span><h3>{value.title}</h3><p>{value.description}</p></article>)}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-pad" id="cerimonias">
      <div className="section-shell">
        <div className="services-heading" data-reveal><div><div className="section-kicker"><span>02</span><span className="kicker-rule" />{client.services.kicker}</div><h2>{client.services.title}<em>{client.services.highlight}</em></h2></div><p>{client.services.description}</p></div>
        <div className="service-list">
          {client.services.items.map((service, index) => <article className="service-card" data-reveal key={service.title}><span className="service-number">0{index + 1}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><span className="service-symbol" aria-hidden="true">✳</span></article>)}
        </div>
        <p className="service-footnote">{client.services.footnote}</p>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery section-shell section-pad" id="momentos">
      <div className="gallery-heading" data-reveal><div className="section-kicker"><span>03</span><span className="kicker-rule" />{client.gallery.kicker}</div><h2>{client.gallery.title}<em>{client.gallery.highlight}</em></h2><p>{client.gallery.description}</p></div>
      <h3 className="gallery-subheading">Fotografias</h3>
      <div className="gallery-grid gallery-photo-grid">{client.gallery.photos.map((photo, index) => <figure className={`gallery-item gallery-photo-${index + 1}`} data-reveal key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption><span>{photo.caption}</span><span>0{index + 1}</span></figcaption></figure>)}</div>
      <h3 className="gallery-subheading gallery-video-heading">Vídeos</h3>
      <div className="gallery-grid gallery-video-grid">{client.gallery.videos.map((video, index) => <figure className="gallery-item gallery-item-video" data-reveal key={video.id}><iframe className="instagram-embed" src={`https://www.instagram.com/p/${video.id}/embed/`} title={video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" /><figcaption><span>{video.caption}</span><span>0{index + 1}</span></figcaption></figure>)}</div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="quote-section section-pad" aria-label="Avaliações públicas">
      <div className="section-shell">
        <div className="section-kicker" data-reveal><span>04</span><span className="kicker-rule" />Opiniões de clientes</div>
        <div className="testimonial-grid">
          {client.testimonials.map((testimonial) => (
            <article className="quote-inner" data-reveal key={testimonial.names}>
              <span className="quote-mark" aria-hidden="true">“</span>
              {testimonial.rating && <p className="review-rating">Nota {testimonial.rating}</p>}
              {testimonial.isSummary && <p className="review-summary-label">Síntese do feedback publicado</p>}
              <blockquote>{testimonial.quote}</blockquote>
              <div className="quote-byline"><span className="quote-line" /><span><strong>{testimonial.names}</strong><small>{testimonial.context}</small></span></div>
              <a className="review-source" href={testimonial.sourceUrl} target="_blank" rel="noreferrer">Ver referência no {testimonial.sourceLabel} <ArrowIcon diagonal /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const contactHref = client.contact.whatsappUrl || (client.contact.email ? `mailto:${client.contact.email}` : "");
  return (
    <section className="contact section-pad" id="contato"><div className="section-shell contact-grid"><div data-reveal><div className="section-kicker"><span>05</span><span className="kicker-rule" />{client.contact.kicker}</div><h2>{client.contact.title}<em>{client.contact.highlight}</em></h2></div><div className="contact-copy" data-reveal><p>{client.contact.description}</p>{contactHref ? <a className="button button-light" href={contactHref} target={client.contact.whatsappUrl ? "_blank" : undefined} rel={client.contact.whatsappUrl ? "noreferrer" : undefined}>{client.contact.cta}<ArrowIcon diagonal /></a> : <p className="contact-missing">Configure um WhatsApp ou e-mail em <code>src/data/client.js</code> para ativar este botão.</p>}<p className="contact-detail">{client.contact.detail}</p></div></div><div className="contact-flower" aria-hidden="true">✳</div></section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="section-shell footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">{client.brandMark}</span><span className="brand-copy"><strong>{client.name}</strong><small>{client.profession}</small></span></a><p>{client.footer.message}</p><a className="back-top" href="#inicio">Voltar ao topo ↑</a></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} {client.name}. {client.footer.rights}</span><span>{client.footer.location}</span>{client.footer.instagramUrl && <a href={client.footer.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowIcon diagonal /></a>}</div></footer>;
}

function App() {
  useReveal();
  useEffect(() => {
    document.title = `${client.name} | ${client.profession}`;
  }, []);
  return <><Navbar /><main><Hero /><About /><Services /><Gallery /><Testimonials /><Contact /></main><Footer /></>;
}

export default App;
