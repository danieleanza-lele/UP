import { useState } from "react";
import logo from "./assets/logo2.png";
import heroImage from "./assets/prompt1.png";
import serviceImage from "./assets/prompt2.png";
import processImage from "./assets/prompt3.png";
import materialsImage from "./assets/prompt4.png";
import testimonialImage from "./assets/prompt5.png";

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
  "Macchine per conservazione farmaci nucleari",
  "Macchine per misurazione",
  "Food & beverage",
  "Macchine industriali"
];

const materials = ["Acciaio inox", "Alluminio", "Materie plastiche", "Ottone", "Ferro"];

const services = [
  {
    title: "Tornitura CNC",
    text: "Pezzi su misura con tolleranze strette e finiture controllate."
  },
  {
    title: "Fresatura CNC",
    text: "Dalle piccole serie ai prototipi complessi, con programmazione ottimizzata."
  },
  {
    title: "Assemblaggi tecnici",
    text: "Gestione integrata per gruppi meccanici e lavorazioni combinate."
  }
];

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="section-title">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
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
      <header className="hero">
        <nav className="nav">
          <a className="logo-wrap" href="#top" aria-label="Torna all'inizio">
            <img src={logo} alt="UP" />
            <div>
              <span className="logo-title">UP Meccanica F.lli Nicolosi</span>
              <span className="logo-sub">Tornitura e fresatura di precisione</span>
            </div>
          </a>
          <div className="nav-links">
            <a href="#top">Home</a>
            <a href="#servizi">Servizi</a>
            <a href="#settori">Settori</a>
            <a href="#processo">Processo</a>
            <a href="#testimonianze">Testimonianze</a>
            <a href="#contatti" className="button ghost">Contatti</a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <span className="badge">Meccanica di precisione</span>
            <h1>
              Costruzione di pezzi meccanici su misura, tornitura e fresatura ad alta
              precisione.
            </h1>
            <p>
              Lavoriamo per aziende automotive, medicali e industriali con focus su qualita,
              affidabilita e tempi certi. Dal prototipo alla piccola serie.
            </p>
            <div className="hero-actions">
              <a href="#preventivo" className="button primary">
                Richiedi un preventivo
              </a>
              <a href="#contatti" className="button secondary">
                Parla con noi
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>+20</strong>
                <span>Anni di esperienza</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Lavorazioni su misura</span>
              </div>
              <div>
                <strong>24/48h</strong>
                <span>Risposta preventivi</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-glow" />
            <div className="hero-media">
              <img src={heroImage} alt="Tornitura e fresatura CNC" />
            </div>
            <h3>Pronti per il tuo progetto</h3>
            <p>
              Mandaci il disegno tecnico e ricevi una valutazione rapida sui tempi e i
              materiali piu adatti.
            </p>
            <ul>
              <li>Consulenza tecnica dedicata</li>
              <li>Materiali certificati</li>
              <li>Controllo qualita interno</li>
            </ul>
            <a href="#preventivo" className="button primary full">
              Avvia una richiesta
            </a>
          </div>
        </div>
        <div className="hero-gradient" />
      </header>

      <section id="servizi" className="section">
        <SectionTitle
          kicker="Servizi"
          title="Lavorazioni meccaniche su misura"
          text="Dalla tornitura alla fresatura, con un ciclo produttivo snello e tracciabile."
        />
        <div className="section-media">
          <img src={serviceImage} alt="Lavorazioni di precisione" />
        </div>
        <div className="grid three">
          {services.map((service) => (
            <div className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="chip">Precisione certificata</span>
            </div>
          ))}
        </div>
      </section>

      <section id="settori" className="section alt">
        <div className="split">
          <div>
            <SectionTitle
              kicker="Settori"
              title="Esperienza su industrie ad alta affidabilita"
              text="Collaborazioni con aziende che richiedono standard elevati e continuita produttiva."
            />
            <div className="tag-list">
              {industries.map((industry) => (
                <span className="tag" key={industry}>
                  {industry}
                </span>
              ))}
            </div>
          </div>
          <div className="highlight">
            <h3>Materiali lavorati</h3>
            <img src={materialsImage} alt="Materiali lavorati" className="materials-img" />
            <ul>
              {materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
            <div className="highlight-callout">
              <strong>Su misura</strong>
              <span>Dal singolo pezzo alle piccole serie.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="processo" className="section">
        <SectionTitle
          kicker="Processo"
          title="Un flusso chiaro, dalla richiesta alla consegna"
          text="Ogni fase e monitorata per garantire precisione e rispetto dei tempi."
        />
        <div className="section-media wide">
          <img src={processImage} alt="Flusso produttivo e controllo qualita" />
        </div>
        <div className="timeline">
          <div>
            <span>01</span>
            <h4>Analisi disegno</h4>
            <p>Verifica fattibilita, materiali e tempi di ciclo.</p>
          </div>
          <div>
            <span>02</span>
            <h4>Programmazione CNC</h4>
            <p>Ottimizzazione lavorazioni per ridurre costi e scarti.</p>
          </div>
          <div>
            <span>03</span>
            <h4>Produzione e controllo</h4>
            <p>Finiture, controlli dimensionali e reportistica.</p>
          </div>
          <div>
            <span>04</span>
            <h4>Consegna rapida</h4>
            <p>Imballo tecnico e spedizione tracciata.</p>
          </div>
        </div>
      </section>

      <section id="testimonianze" className="section alt">
        <SectionTitle
          kicker="Testimonianze"
          title="Fiducia costruita sul campo"
          text="Alcune esperienze dai nostri clienti."
        />
        <div className="section-media">
          <img src={testimonialImage} alt="Controllo di qualita e misurazione" />
        </div>
        <div className="grid three">
          {testimonials.map((item) => (
            <article className="card testimonial" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span>{item.author}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="contatti" className="section contact">
        <div className="split">
          <div>
            <SectionTitle
              kicker="Contatti"
              title="Parliamo del tuo prossimo progetto"
              text="Scrivici per informazioni rapide o richieste tecniche specifiche."
            />
            <div className="contact-cards">
              <div className="mini-card">
                <h4>Telefono</h4>
                <p>+39 000 000 0000</p>
              </div>
              <div className="mini-card">
                <h4>Email</h4>
                <p>info@upmeccanica.it</p>
              </div>
              <div className="mini-card">
                <h4>WhatsApp</h4>
                <p>+39 000 000 0000</p>
              </div>
              <div className="mini-card">
                <h4>Sede</h4>
                <p>Torino, Italia</p>
              </div>
            </div>
          </div>
          <form
            className="form"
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
            <label>
              Nome e cognome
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
              Email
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
            <label>
              Telefono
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
              Messaggio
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
            <button className="button primary" type="submit" disabled={contactStatus.state === "loading"}>
              Invia richiesta
            </button>
            {contactStatus.message && (
              <p className={`form-status ${contactStatus.state}`}>{contactStatus.message}</p>
            )}
          </form>
        </div>
      </section>

      <section id="preventivo" className="section">
        <SectionTitle
          kicker="Preventivo"
          title="Richiesta preventivo rapida"
          text="Compila i dati essenziali: ti rispondiamo entro 24/48 ore."
        />
        <form
          className="form wide"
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
              Nome e cognome
              <input
                required
                value={quoteForm.name}
                onChange={(event) => setQuoteForm({ ...quoteForm, name: event.target.value })}
                placeholder="Mario Rossi"
              />
            </label>
            <label>
              Azienda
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
              Email
              <input
                type="email"
                required
                value={quoteForm.email}
                onChange={(event) => setQuoteForm({ ...quoteForm, email: event.target.value })}
                placeholder="nome@azienda.it"
              />
            </label>
            <label>
              Telefono
              <input
                required
                value={quoteForm.phone}
                onChange={(event) =>
                  setQuoteForm({ ...quoteForm, phone: event.target.value })
                }
                placeholder="+39 333 000 0000"
              />
            </label>
            <label>
              Materiale
              <input
                required
                value={quoteForm.material}
                onChange={(event) =>
                  setQuoteForm({ ...quoteForm, material: event.target.value })
                }
                placeholder="Acciaio inox, alluminio, ottone..."
              />
            </label>
            <label className="span-2">
              Dettagli lavorazione
              <textarea
                required
                value={quoteForm.details}
                onChange={(event) =>
                  setQuoteForm({ ...quoteForm, details: event.target.value })
                }
                placeholder="Descrivi il pezzo, quantita, tolleranze e eventuali urgenze."
                rows="4"
              />
            </label>
          </div>
          <button className="button primary" type="submit" disabled={quoteStatus.state === "loading"}>
            Invia preventivo
          </button>
          {quoteStatus.message && (
            <p className={`form-status ${quoteStatus.state}`}>{quoteStatus.message}</p>
          )}
        </form>
      </section>

      <footer className="footer">
        <div>
          <strong>UP Meccanica</strong>
          <p>Costruzione di pezzi meccanici - tornitura e fresatura.</p>
        </div>
        <div>
          <span>Servizio clienti</span>
          <p>info@upmeccanica.it</p>
        </div>
        <div>
          <span>Telefono</span>
          <p>+39 000 000 0000</p>
        </div>
      </footer>
      <a className="back-to-top" href="#top" aria-label="Torna all'inizio">
        ↑
      </a>
    </div>
  );
}
