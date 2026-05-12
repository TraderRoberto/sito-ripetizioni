"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const steps = [
    {
      title: "1. Primo contatto",
      text: "Facciamo una videochiamata e ci conosciamo. Se ti trovi bene, mi spieghi le tue difficoltà e i tuoi obiettivi.",
    },
    {
      title: "2. Organizziamo un piano efficace",
      text: "Il mio obiettivo è renderti autonomo: costruiamo insieme un piano basato sullo studio attivo.",
    },
    {
      title: "3. Come impariamo?",
      text: "Prima comprendiamo i fondamenti, poi passiamo all’applicazione pratica di ciò che studiamo.",
    },
    {
      title: "4. Bonus",
      text: "Supporto mirato per verifiche, interrogazioni e recupero debiti scolastici.",
    },
  ];

  return (
    <main style={styles.page}>
      
      {/* HERO */}
      <section style={styles.hero}>
        <div style={{ ...styles.badge, opacity: visible ? 1 : 0 }}>
          Ripetizioni • ITIS • Matematica • Economia
        </div>

        <h1 style={{ ...styles.h1, opacity: visible ? 1 : 0 }}>
          Ripetizioni chiare,<br />metodo efficace.
        </h1>

        <p style={{ ...styles.sub, opacity: visible ? 1 : 0 }}>
          Lezioni personalizzate per recupero debiti, verifiche e miglioramento del metodo di studio.
        </p>

        <div style={styles.row}>
          <a style={styles.primaryBtn} href="https://wa.me/393487077178">
            Scrivimi su WhatsApp
          </a>

          <a style={styles.secondaryBtn} href="mailto:scaroniroberto.06@gmail.com">
            Email
          </a>
        </div>
      </section>

      {/* STEPS */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Come si svolgono le lezioni</h2>

        <div style={styles.grid}>
          {steps.map((s, i) => (
            <div key={i} style={styles.card}>
              <h3 style={styles.h3}>{s.title}</h3>
              <p style={styles.cardText}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MATERIE */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Materie trattate</h2>

        <div style={styles.grid}>
          <div style={styles.card}>
            <h3 style={styles.h3}>📊 Economia</h3>
            <p style={styles.cardText}>
              Contabilità, economia aziendale, bilanci e basi di economia fino al livello universitario iniziale.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>📐 Matematica</h3>
            <p style={styles.cardText}>
              Algebra, funzioni, limiti, derivate, integrali e studio completo fino alle superiori.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>⚙️ Materie tecniche ITIS</h3>
            <p style={styles.cardText}>
              Meccanica, disegno tecnico e materie tecniche con approccio pratico e guidato.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2 style={styles.h2}>Iniziamo?</h2>

        <p style={styles.sub}>
          Scrivimi per fissare la prima lezione o chiedere informazioni.
        </p>

        <a style={styles.primaryBtn} href="https://wa.me/393487077178">
          Contattami ora
        </a>
      </section>

    </main>
  );
}

/* ===================== STILI ===================== */

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "linear-gradient(to bottom, #f6f7f9, #eef0f3)",
    color: "#0f172a",
  },

  hero: {
    padding: "140px 20px 90px",
    textAlign: "center",
    maxWidth: 900,
    margin: "0 auto",
  },

  badge: {
    display: "inline-block",
    fontSize: 13,
    padding: "6px 14px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.8)",
    border: "1px solid #e5e7eb",
    color: "#475569",
    marginBottom: 20,
    transition: "all 0.6s ease",
  },

  h1: {
    fontSize: 58,
    fontWeight: 700,
    lineHeight: 1.05,
    marginBottom: 20,
    letterSpacing: "-0.03em",
    transition: "all 0.6s ease",
  },

  sub: {
    fontSize: 18,
    color: "#64748b",
    maxWidth: 600,
    margin: "0 auto 30px",
    lineHeight: 1.6,
    transition: "all 0.6s ease",
  },

  row: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "12px 20px",
    borderRadius: 14,
    background: "#0f172a",
    color: "white",
    textDecoration: "none",
    fontWeight: 600,
  },

  secondaryBtn: {
    padding: "12px 20px",
    borderRadius: 14,
    background: "white",
    border: "1px solid #e2e8f0",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 600,
  },

  section: {
    padding: "90px 20px",
    maxWidth: 1100,
    margin: "0 auto",
  },

  h2: {
    fontSize: 36,
    textAlign: "center",
    marginBottom: 40,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 20,
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    border: "1px solid #e5e7eb",
    borderRadius: 18,
    padding: 20,
    backdropFilter: "blur(10px)",
  },

  h3: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 600,
  },

  cardText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 1.5,
  },

  cta: {
    padding: "110px 20px",
    textAlign: "center",
  },
};