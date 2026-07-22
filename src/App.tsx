import type { CSSProperties } from "react";

// Theme (derived from the Architecture Design System)
const theme = {
  primary: "#009ADE",
  secondary: "#021725",
  background: "#0B0B0F",
  foreground: "#F4F4F5",
  font: "system-ui, -apple-system, 'Segoe UI', sans-serif",
};

// Derived, palette-aware surface colors.
const ui = {
  muted: "rgba(244, 244, 245, 0.62)",
  faint: "rgba(244, 244, 245, 0.42)",
  surface: "rgba(255,255,255,0.05)",
  border: "rgba(255,255,255,0.14)",
  onPrimary: "#ffffff",
};

const PROJECTS = [
  { title: "Project Alpha", desc: "A short description of your first project or feature." },
  { title: "Project Beta", desc: "Another placeholder card demonstrating the layout." },
  { title: "Project Gamma", desc: "Swap these cards for your real content." },
];

export default function App() {
  return (
    <div style={styles.page}>
      {/* Hero */}
      <header style={styles.hero}>
        <span style={styles.badge}>Generated with Tring Flow</span>
        <h1 style={styles.title}>mks</h1>
        <p style={styles.subtitle}>
          A starter React application scaffolded and ready to build on.
        </p>
        <div style={styles.actions}>
          <button style={styles.primaryBtn}>Get Started</button>
          <button style={styles.ghostBtn}>Learn More</button>
        </div>
      </header>

      {/* About */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>About</h2>
        <p style={styles.paragraph}>
          This is a placeholder About section. Replace it with a description of your product,
          your team, or what this application does. The layout, colors and typography below
          come from your generated design system.
        </p>
      </section>

      {/* Projects */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Projects</h2>
        <div style={styles.grid}>
          {PROJECTS.map((p) => (
            <div key={p.title} style={styles.card}>
              <div style={styles.cardDot} />
              <h3 style={styles.cardTitle}>{p.title}</h3>
              <p style={styles.cardDesc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer — theme showcase */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>Theme</p>
        <div style={styles.swatches}>
          {[
            { label: "Primary", color: theme.primary },
            { label: "Secondary", color: theme.secondary },
            { label: "Background", color: theme.background },
          ].map((s) => (
            <div key={s.label} style={styles.swatch}>
              <span style={{ ...styles.swatchColor, background: s.color }} />
              <span style={styles.swatchLabel}>{s.label}</span>
              <span style={styles.swatchHex}>{s.color}</span>
            </div>
          ))}
        </div>
        <p style={styles.footerFont}>Font: {theme.font.split(",")[0]}</p>
        <p style={styles.copyright}>© {new Date().getFullYear()} mks. All rights reserved.</p>
      </footer>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  page: { minHeight: "100vh", background: theme.background, color: theme.foreground, fontFamily: theme.font, margin: 0 },
  hero: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "96px 24px 64px", gap: 16 },
  badge: { fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: theme.primary, border: "1px solid " + theme.primary + "55", borderRadius: 999, padding: "4px 12px" },
  title: { fontSize: 56, fontWeight: 800, margin: 0, lineHeight: 1.05, backgroundImage: "linear-gradient(90deg," + theme.primary + "," + theme.secondary + ")", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
  subtitle: { fontSize: 18, color: ui.muted, maxWidth: 520, margin: 0 },
  actions: { display: "flex", gap: 12, marginTop: 12 },
  primaryBtn: { background: theme.primary, color: ui.onPrimary, border: "none", borderRadius: 10, padding: "12px 24px", fontSize: 15, fontWeight: 600, cursor: "pointer" },
  ghostBtn: { background: "transparent", color: theme.foreground, border: "1px solid " + ui.border, borderRadius: 10, padding: "12px 24px", fontSize: 15, fontWeight: 600, cursor: "pointer" },
  section: { maxWidth: 960, margin: "0 auto", padding: "48px 24px" },
  sectionTitle: { fontSize: 28, fontWeight: 700, marginBottom: 16 },
  paragraph: { fontSize: 16, color: ui.muted, lineHeight: 1.7, maxWidth: 700 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 },
  card: { background: ui.surface, border: "1px solid " + ui.border, borderRadius: 16, padding: 24 },
  cardDot: { width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg," + theme.primary + "," + theme.secondary + ")", marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: 700, margin: "0 0 8px" },
  cardDesc: { fontSize: 14, color: ui.muted, lineHeight: 1.6, margin: 0 },
  footer: { borderTop: "1px solid " + ui.border, marginTop: 32, padding: "40px 24px", textAlign: "center" },
  footerText: { fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: ui.faint, marginBottom: 16 },
  swatches: { display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 },
  swatch: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6 },
  swatchColor: { width: 48, height: 48, borderRadius: 10, border: "1px solid " + ui.border },
  swatchLabel: { fontSize: 12, color: ui.muted },
  swatchHex: { fontSize: 11, color: ui.faint, fontFamily: "monospace" },
  footerFont: { fontSize: 13, color: ui.muted, marginBottom: 8 },
  copyright: { fontSize: 12, color: ui.faint, margin: 0 },
};
