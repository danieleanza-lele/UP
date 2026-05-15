import { useState } from "react";
import logo from "./assets/logo2.webp";
import heroImage from "./assets/prompt1.webp";
import serviceImage from "./assets/prompt2.webp";
import processImage from "./assets/prompt3.webp";
import materialsImage from "./assets/prompt4.webp";
import testimonialImage from "./assets/prompt5.webp";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

const initialContact = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

const initialQuote = {
  name: "",
  email: "",
  phone: "",
  company: "",
  material: "",
  details: ""
};

const testimonials = [
  {
    title: "Precisione costante",
    text:
      "Tempi rispettati e tolleranze sempre in linea con i nostri standard di qualita.",
    author: "Responsabile produzione, settore automotive"
  },
  {
    title: "Supporto tecnico reale",
    text:
      "Ci hanno aiutato a ottimizzare il disegno del pezzo e ridurre gli scarti.",
    author: "Ufficio tecnico, macchine per misurazione"
  },
  {
    title: "Affidabilita sulle consegne",
    text:
      "Lavorazioni su misura consegnate nei tempi richiesti senza sorprese.",
    author: "Supply chain, settore medicale"
  }
];

const industries = [
  "Automotive",
  "Medicale",
  "Conservazione farmaci nucleari",
  "Macchine per misurazione",
  "Food & beverage",
  "Macchine industriali"
];

const materials = ["Acciaio inox", "Alluminio", "Materie plastiche", "Ottone", "Ferro"];

const services = [
  {
    title: "Tornitura CNC",
    text: "Pezzi su misura con tolleranze strette e finiture controllate per ogni esigenza tecnica."
  },
  {
    title: "Fresatura CNC",
    text: "Dalle piccole serie ai prototipi complessi, con programmazione ottimizzata CAM."
  },
  {
    title: "Assemblaggi tecnici",
    text: "Gestione integrata per gruppi meccanici complessi e lavorazioni combinate."
  }
];

const processSteps = [
  {
    number: "01",
    title: "Analisi disegno",
    text: "Verifica fattibilita, materiali e tempi di ciclo."
  },
  {
    number: "02",
    title: "Programmazione CNC",
    text: "Ottimizzazione lavorazioni per ridurre costi e scarti."
  },
  {
    number: "03",
    title: "Produzione e controllo",
    text: "Finiture, controlli dimensionali e reportistica."
  },
  {
    number: "04",
    title: "Consegna rapida",
    text: "Imballo tecnico e spedizione tracciata."
  }
];

function SectionTitle({ kicker, title, text, center = false }) {
  return (
    <div className={`section-title${center ? " center" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function StatusMessage({ status }) {
  if (!status.message) {
    return null;
  }

  return <p className={`form-status ${status.state}`}>{status.message}</p>;
}

export default function App() {
  const [contactForm, setContactForm] = useState(initialContact);
  const [quoteForm, setQuoteForm] = useState(initialQuote);
  const [contactStatus, setContactStatus] = useState({ state: "idle", message: "" });
  const [quoteStatus, setQuoteStatus] = useState({ state: "idle", message: "" });

  const handleSubmit = async ({ endpoint, payload, setStatus, reset }) => {
    setStatus({ state: "loading", message: "Invio in corso..." });

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Errore di invio");
      }

      const data = await response.json();
      setStatus({ state: "success", message: data.message || "Richiesta inviata" });
      reset();
    } catch (error) {
      setStatus({
        state: "error",
        message: "Non siamo riusciti a inviare la richiesta. Riprova tra poco."
      });
    }
  };

  return (
    <div className="app">
      <span id="top" className="anchor" />

      <header className="topbar">
        <nav className="topbar-inner">
          <a className="brand" href="#top" aria-label="Torna all'inizio">
            <img src={logo} alt="Logo UP Meccanica F.lli Nicolosi" />
            <div className="brand-copy">
              <span className="brand-title">UP Meccanica</span>
              <span className="brand-tag">F.lli Nicolosi</span>
            </div>
          </a>

          <div className="menu">
            <a href="#home">Home</a>
            <a href="#servizi">Servizi</a>
            <a href="#settori">Settori</a>
            <a href="#processo">Processo</a>
            <a href="#testimonianze">Testimonianze</a>
          </div>

          <a className="button primary compact" href="#contatti">
            Contatti
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="pill">
                <span className="pill-dot" />
                <span>Meccanica di precisione</span>
              </div>

              <h1>
                Costruzione di pezzi meccanici su misura,{" "}
                <span>tornitura e fresatura</span> ad alta precisione.
              </h1>

              <p>
                Lavoriamo per aziende automotive, medicali e industriali con focus su
                qualita, affidabilita e tempi certi. Dal prototipo alla piccola serie.
              </p>

              <div className="hero-actions">
                <a href="#preventivo" className="button primary">
                  Richiedi un preventivo
                </a>
                <a href="#contatti" className="button secondary">
                  Parla con noi
                </a>
              </div>

              <div className="stats">
                <article className="stat-card">
                  <strong>+20</strong>
                  <span>Anni di esperienza</span>
                </article>
                <article className="stat-card">
                  <strong>100%</strong>
                  <span>Lavorazioni su misura</span>
                </article>
                <article className="stat-card">
                  <strong>24/48h</strong>
                  <span>Risposta preventivi</span>
                </article>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-shell">
                <img src={heroImage} alt="Tornitura e fresatura CNC di precisione" />
                <div className="image-overlay" />
              </div>

              <aside className="floating-panel">
                <h3>Pronti per il tuo progetto</h3>
                <p>Mandaci il disegno tecnico e ricevi una valutazione rapida.</p>
                <ul className="feature-list">
                  <li>Consulenza tecnica dedicata</li>
                  <li>Materiali certificati</li>
                  <li>Controllo qualita interno</li>
                </ul>
                <a href="#preventivo" className="button primary full">
                  Avvia una richiesta
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section id="servizi" className="section section-dark">
          <div className="container">
            <SectionTitle
              kicker="Servizi"
              title="Lavorazioni meccaniche su misura"
              text="Dalla tornitura alla fresatura, con un ciclo produttivo snello e tracciabile."
            />

            <div className="section-banner">
              <img src={serviceImage} alt="Dettaglio di un pezzo lavorato di precisione" />
            </div>

            <div className="cards-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="micro-tag">Precisione certificata</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="settori" className="section">
          <div className="container split">
            <div>
              <SectionTitle
                kicker="Settori"
                title="Esperienza su industrie ad alta affidabilita"
                text="Collaborazioni con aziende che richiedono standard elevati e continuita produttiva."
              />

              <div className="chips">
                {industries.map((industry) => (
                  <span className="chip" key={industry}>
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <article className="material-card">
              <h3>Materiali lavorati</h3>
              <img src={materialsImage} alt="Materiali lavorati in officina" />
              <ul className="material-list">
                {materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
              <div className="material-note">
                <strong>Su misura</strong>
                <span>Dal singolo pezzo alle piccole serie.</span>
              </div>
            </article>
          </div>
        </section>

        <section id="processo" className="section section-alt">
          <div className="container">
            <SectionTitle
              kicker="Processo"
              title="Un flusso chiaro, dalla richiesta alla consegna"
              text="Ogni fase e monitorata per garantire precisione e rispetto dei tempi."
              center
            />

            <div className="section-banner process-banner">
              <img src={processImage} alt="Workflow tecnico dalla progettazione alla produzione" />
            </div>

            <div className="process-grid">
              {processSteps.map((step) => (
                <article className="process-card" key={step.number}>
                  <span className="process-index">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonianze" className="section">
          <div className="container">
            <SectionTitle
              kicker="Testimonianze"
              title="Fiducia costruita sul campo"
              text="Alcune esperienze dai nostri clienti."
            />

            <div className="section-banner testimonial-banner">
              <img src={testimonialImage} alt="Controllo di qualita con strumento di misura" />
            </div>

            <div className="cards-grid">
              {testimonials.map((item) => (
                <article className="testimonial-card" key={item.title}>
                  <div className="review-row" aria-hidden="true">
                    <span className="review-dot" />
                    <span className="review-dot" />
                    <span className="review-dot" />
                    <span className="review-dot" />
                    <span className="review-dot" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>"{item.text}"</p>
                  <span className="testimonial-author">{item.author}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contatti" className="section section-dark">
          <div className="container contact-layout">
            <div className="contact-copy">
              <SectionTitle
                kicker="Contatti"
                title="Parliamo del tuo prossimo progetto"
                text="Scrivici per informazioni rapide o richieste tecniche specifiche."
              />

              <div className="contact-grid">
                <article className="contact-box">
                  <span>Telefono</span>
                  <strong>+39 000 000 0000</strong>
                </article>
                <article className="contact-box">
                  <span>Email</span>
                  <strong>info@upmeccanica.it</strong>
                </article>
                <article className="contact-box">
                  <span>WhatsApp</span>
                  <strong>+39 000 000 0000</strong>
                </article>
                <article className="contact-box">
                  <span>Sede</span>
                  <strong>Torino, Italia</strong>
                </article>
              </div>
            </div>

            <form
              className="form-panel"
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit({
                  endpoint: "/api/contacts",
                  payload: contactForm,
                  setStatus: setContactStatus,
                  reset: () => setContactForm(initialContact)
                });
              }}
            >
              <h3>Scrivici ora</h3>

              <div className="form-grid contact-form-grid">
                <label>
                  <span>Nome e cognome</span>
                  <input
                    required
                    value={contactForm.name}
                    onChange={(event) =>
                      setContactForm({ ...contactForm, name: event.target.value })
                    }
                    placeholder="Mario Rossi"
                  />
                </label>

                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(event) =>
                      setContactForm({ ...contactForm, email: event.target.value })
                    }
                    placeholder="nome@azienda.it"
                  />
                </label>
              </div>

              <label>
                <span>Telefono</span>
                <input
                  required
                  value={contactForm.phone}
                  onChange={(event) =>
                    setContactForm({ ...contactForm, phone: event.target.value })
                  }
                  placeholder="+39 333 000 0000"
                />
              </label>

              <label>
                <span>Messaggio</span>
                <textarea
                  required
                  value={contactForm.message}
                  onChange={(event) =>
                    setContactForm({ ...contactForm, message: event.target.value })
                  }
                  placeholder="Raccontaci cosa ti serve e le tempistiche."
                  rows="4"
                />
              </label>

              <button
                className="button primary full uppercase"
                type="submit"
                disabled={contactStatus.state === "loading"}
              >
                Invia richiesta
              </button>

              <StatusMessage status={contactStatus} />
            </form>
          </div>
        </section>

        <section id="preventivo" className="section quote-section">
          <div className="container quote-shell">
            <SectionTitle
              kicker="Preventivo"
              title="Richiesta preventivo rapida"
              text="Compila i dati essenziali: ti rispondiamo entro 24/48 ore."
              center
            />

            <form
              className="form-panel glass"
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit({
                  endpoint: "/api/quotes",
                  payload: quoteForm,
                  setStatus: setQuoteStatus,
                  reset: () => setQuoteForm(initialQuote)
                });
              }}
            >
              <div className="form-grid">
                <label>
                  <span>Nome e cognome</span>
                  <input
                    required
                    value={quoteForm.name}
                    onChange={(event) => setQuoteForm({ ...quoteForm, name: event.target.value })}
                    placeholder="Mario Rossi"
                  />
                </label>

                <label>
                  <span>Azienda</span>
                  <input
                    required
                    value={quoteForm.company}
                    onChange={(event) =>
                      setQuoteForm({ ...quoteForm, company: event.target.value })
                    }
                    placeholder="Nome azienda"
                  />
                </label>

                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(event) => setQuoteForm({ ...quoteForm, email: event.target.value })}
                    placeholder="nome@azienda.it"
                  />
                </label>

                <label>
                  <span>Telefono</span>
                  <input
                    required
                    value={quoteForm.phone}
                    onChange={(event) => setQuoteForm({ ...quoteForm, phone: event.target.value })}
                    placeholder="+39 333 000 0000"
                  />
                </label>
              </div>

              <label>
                <span>Materiale</span>
                <input
                  required
                  value={quoteForm.material}
                  onChange={(event) =>
                    setQuoteForm({ ...quoteForm, material: event.target.value })
                  }
                  placeholder="Acciaio inox, alluminio, ottone..."
                />
              </label>

              <label>
                <span>Dettagli lavorazione</span>
                <textarea
                  required
                  value={quoteForm.details}
                  onChange={(event) =>
                    setQuoteForm({ ...quoteForm, details: event.target.value })
                  }
                  placeholder="Descrivi il pezzo, quantita, tolleranze e eventuali urgenze."
                  rows="5"
                />
              </label>

              <button
                className="button accent full uppercase"
                type="submit"
                disabled={quoteStatus.state === "loading"}
              >
                Invia preventivo
              </button>

              <StatusMessage status={quoteStatus} />
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid container">
          <div>
            <div className="footer-brand">
              <img src={logo} alt="UP Meccanica" />
              <div>
                <strong>UP Meccanica</strong>
                <span>F.lli Nicolosi</span>
              </div>
            </div>
            <p>
              Costruzione di pezzi meccanici, tornitura e fresatura di precisione per
              aziende che cercano affidabilita, tempi certi e supporto tecnico.
            </p>
          </div>

          <div>
            <h4>Servizio clienti</h4>
            <a href="mailto:info@upmeccanica.it">info@upmeccanica.it</a>
            <a href="#contatti">Supporto tecnico</a>
            <a href="#preventivo">Richiesta preventivo</a>
          </div>

          <div>
            <h4>Telefono</h4>
            <a href="tel:+390000000000">+39 000 000 0000</a>
            <a href="#contatti">WhatsApp Business</a>
            <a href="#settori">Settori serviti</a>
          </div>

          <div>
            <h4>Informazioni</h4>
            <a href="#servizi">Servizi</a>
            <a href="#processo">Processo produttivo</a>
            <a href="#testimonianze">Testimonianze</a>
          </div>
        </div>

        <div className="footer-bottom container">
          <p>© 2026 UP Meccanica F.lli Nicolosi. Tutti i diritti riservati.</p>
        </div>
      </footer>

      <a className="back-to-top" href="#top" aria-label="Torna all'inizio">
        UP
      </a>
    </div>
  );
}
