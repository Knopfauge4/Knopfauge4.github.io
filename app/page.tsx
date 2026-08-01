"use client";

import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";

type PageKey = "home" | "about" | "services" | "contact" | "lookbook" | "blog";

const navItems: { label: string; href: string; page: PageKey }[] = [
  { label: "Home", href: "/", page: "home" },
  { label: "About", href: "/about-me/", page: "about" },
  { label: "Leistungen", href: "/our-services/", page: "services" },
  { label: "Kontakt", href: "/contact-2/", page: "contact" },
  { label: "Lookbook", href: "/impressionen/", page: "lookbook" },
  { label: "Blog", href: "/hochzeitsplaner-blog/", page: "blog" },
];

const services = [
  {
    name: "Full-Service Planung",
    eyebrow: "Ich unterstütze von Anfang bis Ende",
    text: "Planung, Gestaltung, Koordination, Verträge – ich übernehme alles, was Zeit und Nerven kostet. So bleibt eure Verlobungszeit genau das, was sie sein soll: aufregend, leicht und ganz eure.",
  },
  {
    name: "Teilplanung",
    eyebrow: "Ihr habt bereits einen Teil erledigt?",
    text: "Ihr habt schon organisiert, aber die To-do-Liste wird trotzdem länger? Ich steige genau dort ein, wo euch Expertise, Struktur und ein klarer Blick von außen weiterbringen.",
  },
  {
    name: "Tagesbetreuung",
    eyebrow: "Ansprechpartnerin vor Ort",
    text: "Am Hochzeitstag halte ich euch den Rücken frei, koordiniere alle Dienstleister und löse die kleinen Dinge, bevor sie groß werden. Euer einziger Job: genießen.",
  },
];

const gallery = [
  ["/media/lookbook-portrait.jpg", "Portrait der Braut", "tall"],
  ["/media/table-scene.jpg", "Elegante Hochzeitstafel", "wide"],
  ["/media/ceremony.jpg", "Zeremonie", "wide"],
  ["/media/wedding-portrait.jpg", "Brautpaar", "tall"],
  ["/media/flowers.jpg", "Blumenarrangement", "wide"],
  ["/media/editorial-moment.jpg", "Editorial Moment", "portrait"],
] as const;

function pageFromPath(pathname: string): PageKey {
  if (pathname.includes("about-me")) return "about";
  if (pathname.includes("our-services")) return "services";
  if (pathname.includes("contact-2")) return "contact";
  if (pathname.includes("impressionen")) return "lookbook";
  if (pathname.includes("hochzeitsplaner-blog")) return "blog";
  return "home";
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      className={`logo ${light ? "logo--light" : ""}`}
      src="/media/palatinate-logo.png"
      alt="Palatinate Weddings"
    />
  );
}

function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const page = pageFromPath(pathname);
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header ${overlay ? "site-header--overlay" : ""}`}>
      <a className="brand" href="/" aria-label="Palatinate Weddings – Startseite">
        <Logo light={overlay} />
      </a>
      <button
        className="menu-button"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        <span />
        <span />
        <span />
        <span className="sr-only">Menü öffnen</span>
      </button>
      <nav id="main-navigation" className={open ? "site-nav site-nav--open" : "site-nav"}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={item.page === page ? "active" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Button({ href = "/contact-2/", children = "Kontakt" }: { href?: string; children?: React.ReactNode }) {
  return <a className="button" href={href}>{children}</a>;
}

function PageHero({ title, kicker, image = "/media/hero-couple.jpeg" }: { title: string; kicker?: string; image?: string }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(48,31,34,.24), rgba(48,31,34,.06)), url(${image})` }}>
      <Header overlay />
      <div className="page-hero__title">
        {kicker && <p className="eyebrow eyebrow--light">{kicker}</p>}
        <h1>{title}</h1>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="steps section-shell">
      <p className="eyebrow">So starten wir gemeinsam</p>
      <h2>Ganz entspannt zu eurem großen Tag.</h2>
      <div className="steps__grid">
        {[
          ["Schritt 1", "Meldet euch!", "Ein kurzes Hallo reicht – den Rest besprechen wir gemeinsam."],
          ["Schritt 2", "Wir lernen uns kennen", "In entspannter Atmosphäre erzählt ihr mir von eurer Vision – ich höre zu."],
          ["Schritt 3", "Die Reise beginnt", "Ab jetzt plant ihr nicht mehr allein. Ich bin an eurer Seite und unterstütze euch."],
        ].map(([number, title, text]) => (
          <article className="step" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className={compact ? "contact-form contact-form--compact" : "contact-form"} onSubmit={submit}>
      <div className="form-grid">
        <label>Vorname<input required name="firstName" /></label>
        <label>Nachname<input required name="lastName" /></label>
        <label>E-Mail<input required type="email" name="email" /></label>
        <label>Telefonnummer<input type="tel" name="phone" /></label>
        <label>Hochzeitsdatum<input type="date" name="date" /></label>
        <label>Ort der Hochzeit<input name="place" /></label>
      </div>
      <label>Erzählt mir mehr<textarea name="message" rows={5} /></label>
      <label className="check"><input required type="checkbox" /> <span>Hiermit bestätige ich, dass ich die Datenschutzerklärung zur Kenntnis genommen habe.</span></label>
      <button className="button button--dark" type="submit">Senden</button>
      {sent && <p className="form-success" role="status">Vielen Dank! Eure Anfrage wurde vorgemerkt.</p>}
    </form>
  );
}

function ContactPanel() {
  return (
    <section className="contact-panel">
      <div className="contact-panel__image" />
      <div className="contact-panel__content">
        <p className="eyebrow">Ein Glas Wein, ein Kaffee, ein kurzes Telefonat?</p>
        <h2>Lasst uns über eure Hochzeit sprechen.</h2>
        <p>Meldet euch einfach, unverbindlich und kostenfrei. Wir besprechen eure Ideen und schauen gemeinsam, wie ich euch am besten unterstützen kann.</p>
        <ContactForm compact />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main section-shell">
        <div>
          <Logo />
          <p className="footer-script">Love is in the details.</p>
        </div>
        <div>
          <p className="eyebrow">Follow me</p>
          <a href="https://www.instagram.com/palatinate_weddings/">Instagram</a>
          <a href="https://www.facebook.com/palatinate_weddings/">Facebook</a>
          <a href="mailto:info@palatinateweddings.de">info@palatinateweddings.de</a>
        </div>
        <div>
          <p className="eyebrow">Infos</p>
          <a href="/contact-2/">Kontakt</a>
          <a href="#">Datenschutz</a>
          <a href="#">Impressum</a>
        </div>
      </div>
      <p className="site-footer__copyright">© 2026 Palatinate Weddings</p>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <Header overlay />
        <div className="hero__content">
          <p className="hero__script">Herzlich willkommen!</p>
          <h1>Some moments stay with you forever.<br />Let&apos;s create one.</h1>
        </div>
        <a className="hero__scroll" href="#intro">Scroll to discover <span>↓</span></a>
      </section>
      <main>
        <section id="intro" className="intro section-shell split split--intro">
          <div>
            <p className="eyebrow">Ihr seid bereit, Ja zu sagen?</p>
            <h2>Ich helfe euch, den Weg dorthin zu gestalten.</h2>
          </div>
          <div>
            <p>Ihr habt wenig Zeit, aber große Pläne? Ich unterstütze euch, wo ihr mich braucht, damit am Ende ein Tag entsteht, der sich für euch genau richtig anfühlt. Mit euren Ideen, eurem Stil und eurer Geschichte.</p>
            <p>Egal wo, ich bin an eurer Seite.</p>
            <Button />
          </div>
        </section>
        <section className="about-teaser">
          <div className="about-teaser__portrait"><img src="/media/portrait-leila.png" alt="Delila Benner" /></div>
          <div className="about-teaser__copy">
            <p className="eyebrow">Hi, ich bin Delila</p>
            <h2>Hochzeitsplanerin für einzigartige und stilvolle Hochzeiten rund um die Pfalz.</h2>
            <p>Mein Name ist Delila Benner, ich bin die Gründerin von Palatinate Weddings. Mit Leidenschaft für Design und einem Auge für Details mache ich eure Hochzeit zu einem unvergesslichen Erlebnis.</p>
            <Button href="/about-me/">Mehr über mich</Button>
          </div>
        </section>
        <section className="promise section-shell">
          <p className="promise__script">Loveletters</p>
          <h2>Jede Hochzeit erzählt eine Geschichte.<br />Ich sorge dafür, dass eure unvergesslich wird.</h2>
        </section>
        <section className="service-strip">
          <div className="service-strip__intro">
            <p className="eyebrow eyebrow--light">Leistungen im Überblick</p>
            <h2>Für genau die Unterstützung, die ihr braucht.</h2>
          </div>
          <div className="service-strip__items">
            {services.map((service, index) => <article key={service.name}><span>0{index + 1}</span><h3>{service.name}</h3><p>{service.text}</p><Button href="/our-services/">Mehr erfahren</Button></article>)}
          </div>
        </section>
        <Steps />
        <ContactPanel />
        <section className="instagram section-shell">
          <p className="eyebrow">Follow me on Instagram</p>
          <h2>@palatinate_weddings</h2>
          <div className="instagram__grid">{gallery.slice(0, 4).map(([src, alt]) => <img key={src} src={src} alt={alt} />)}</div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function About() {
  return <><PageHero title="about me" image="/media/hero-couple.jpeg" /><main>
    <section className="about-page section-shell split">
      <div><p className="eyebrow">Delila Benner | Palatinate Weddings | Hochzeitsplanerin</p><h2>Rheinland-Pfalz · Mainz · Umgebung</h2><p className="about-page__role">Gründerin | Planerin</p></div>
      <div className="about-page__image"><img src="/media/editorial-moment.jpg" alt="Delila bei der Arbeit" /></div>
      <div className="about-page__bio"><p>Schon immer hatte ich Freude daran zu planen, zu gestalten und Menschen damit glücklich zu machen. Was als Herzenssache begann, habe ich letztendlich zu meinem Beruf gemacht – mit Blick fürs Detail, Gespür für Ästhetik und einem gesunden Perfektionismus.</p><p>Die Pfalz ist meine Heimat und mein Herzensort. Hier habe ich ein gewachsenes Netzwerk an Dienstleistern aufgebaut, auf das ich für euch zurückgreifen kann.</p><Button>Lernt mich kennen</Button></div>
    </section>
    <section className="belief"><div className="section-shell"><p className="eyebrow eyebrow--light">Meine Überzeugung</p><h2>Mehr als Planung.</h2><p>Was mich antreibt, ist nicht die perfekte Checkliste. Es ist euer Lächeln, wenn alles zusammenkommt. Wenn ein Tag entsteht, der sich genau richtig anfühlt, weil er wirklich zu dem passt, was ihr seid.</p><p className="belief__sign">Eure Delila</p></div></section>
    <Steps />
  </main><Footer /></>;
}

function Services() {
  return <><PageHero title="Leistungen" kicker="Let’s create something beautiful together" image="/media/table-scene.jpg" /><main>
    <section className="services-intro section-shell split"><div><p className="eyebrow">Von der Vollplanung bis zur Tagesbetreuung</p><h2>Genau das, was zu euch passt.</h2></div><div><p>Noch unsicher, was ihr braucht? Kein Problem. In einem kostenfreien Erstgespräch lernen wir uns kennen, besprechen eure Wünsche und erstellen eine erste Budgetübersicht – unverbindlich und ohne Druck.</p><Button /></div></section>
    <section className="service-list">{services.map((service, index) => <article className="service-list__item" key={service.name}><div className="service-list__number">0{index + 1}</div><div><p className="eyebrow">{service.eyebrow}</p><h2>{service.name}</h2></div><div><p>{service.text}</p><Button /></div></article>)}</section>
    <ContactPanel />
  </main><Footer /></>;
}

function Contact() {
  return <><PageHero title="Kontakt" kicker="Your dream, my passion. Let's talk" image="/media/flowers.jpg" /><main>
    <section className="contact-page section-shell"><div className="contact-page__heading"><p className="eyebrow">Ganz unverbindlich und kostenfrei</p><h2>Ich freue mich auf euch!</h2><p>Erzählt mir von euren Ideen. Gemeinsam schauen wir, wie eure Hochzeit genau so werden kann, wie ihr sie euch wünscht.</p></div><ContactForm /></section>
    <section className="contact-details section-shell"><div><p className="eyebrow">So erreicht ihr mich</p><h2>Ich freue mich auf euch!</h2></div><div><p><strong>E-Mail:</strong><br /><a href="mailto:info@palatinateweddings.de">info@palatinateweddings.de</a></p><p><strong>Mobil:</strong><br />0155 67236533</p><p><strong>Instagram:</strong><br />@palatinate_weddings</p></div></section>
    <Steps />
  </main><Footer /></>;
}

function Lookbook() {
  return <><PageHero title="Lookbook" kicker="Inspirationen für euren Moment" image="/media/ceremony.jpg" /><main>
    <section className="lookbook-intro section-shell"><p className="eyebrow">Get inspired</p><h2>Momente, die in Erinnerung bleiben.</h2><p>Liebe liegt in den großen Gesten und in den feinen Details. Eine Auswahl aus Hochzeiten, die ihren eigenen Zauber hatten.</p></section>
    <section className="masonry section-shell">{gallery.map(([src, alt, size]) => <figure className={`masonry__item masonry__item--${size}`} key={src}><img src={src} alt={alt} /></figure>)}</section>
    <section className="gallery-cta"><p className="eyebrow eyebrow--light">Eure Geschichte beginnt hier</p><h2>Let&apos;s create one together.</h2><Button /></section>
  </main><Footer /></>;
}

function Blog() {
  const posts = [
    ["Meine Top-Tipps für stressfreies Planen", "Wie ihr den Weg zu eurem Ja-Wort wirklich genießen könnt. Diese ersten Wochen sind magisch – mit der richtigen Struktur bleiben sie es auch.", "/media/flowers.jpg"],
    ["Warum ich Hochzeitsplanerin in der Pfalz wurde", "Die Pfalz ist mein Herzensort: voller besonderer Ecken, starker Dienstleister und Geschichten, die man feiern möchte.", "/media/wedding-portrait.jpg"],
  ];
  return <><PageHero title="Blog" kicker="Gedanken, Tipps & Inspirationen aus meinem Planer-Alltag" image="/media/flowers.jpg" /><main>
    <section className="blog-intro section-shell"><p>Damit ihr bestens vorbereitet in die schönste Zeit eures Lebens startet.</p></section>
    <section className="blog-grid section-shell">{posts.map(([title, text, src]) => <article className="post" key={title}><img src={src} alt="Hochzeitsinspiration" /><div><time>15 März 2026</time><h2>{title}</h2><p>{text}</p><a href="#" className="text-link">Read more <span>→</span></a></div></article>)}</section>
  </main><Footer /></>;
}

export default function WeddingSite() {
  const pathname = usePathname();
  const page = pageFromPath(pathname);
  const content = { home: <Home />, about: <About />, services: <Services />, contact: <Contact />, lookbook: <Lookbook />, blog: <Blog /> }[page];
  return <>{content}<a className="quick-contact" href="/contact-2/">✦ Schreibt mir gerne!</a></>;
}
