/**
 * ArchDiagram — lightweight SVG-based architecture diagrams.
 * theme-aware via CSS variables.
 * variant: 'minigpt' | 'paytrax' | 'bookmycorner'
 */

const NODE_STYLE = {
  rx: 8,
  fill: 'var(--card-bg-alt)',
  stroke: 'var(--border)',
  strokeWidth: 1.5,
};

const LABEL = {
  fill: 'var(--text-primary)',
  fontSize: 12,
  fontFamily: 'Inter, system-ui, sans-serif',
  fontWeight: 600,
  textAnchor: 'middle',
};

const SUB = {
  fill: 'var(--text-secondary)',
  fontSize: 10,
  fontFamily: 'Inter, system-ui, sans-serif',
  textAnchor: 'middle',
};

const ACCENT = { fill: 'var(--accent)', fontSize: 10, fontFamily: 'Inter, system-ui, sans-serif', textAnchor: 'middle', fontWeight: 600 };

function Arrow({ x1, y1, x2, y2 }) {
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="var(--border)" strokeWidth={1.5}
      markerEnd="url(#arrowhead)"
    />
  );
}

function Box({ x, y, w = 130, h = 50, label, sub, accent }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} {...NODE_STYLE} />
      <text x={x + w / 2} y={y + (sub || accent ? 20 : h / 2 + 4)} {...LABEL}>{label}</text>
      {sub    && <text x={x + w / 2} y={y + 34} {...SUB}>{sub}</text>}
      {accent && <text x={x + w / 2} y={y + 34} {...ACCENT}>{accent}</text>}
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="var(--border)" />
      </marker>
    </defs>
  );
}

// ── MiniGPT: React → Express/Node → MongoDB + OpenAI API ──────────────────────
function MiniGPTDiagram() {
  return (
    <svg viewBox="0 0 620 160" xmlns="http://www.w3.org/2000/svg" aria-label="MiniGPT architecture diagram" role="img" style={{ width: '100%', maxWidth: 620 }}>
      <Defs />
      {/* Nodes */}
      <Box x={10}  y={55} label="React Frontend"  sub="UI + State" />
      <Box x={180} y={55} label="Express API"      sub="Node.js Server" />
      <Box x={350} y={10} label="MongoDB"           sub="Chat Sessions" />
      <Box x={350} y={100} label="OpenAI API"      accent="gpt-3.5 / gpt-4" />
      <Box x={490} y={55} w={120} label="Vercel / Railway" sub="Deployment" />
      {/* Arrows */}
      <Arrow x1={140} y1={80} x2={180} y2={80} />
      <Arrow x1={310} y1={65} x2={350} y2={40} />
      <Arrow x1={310} y1={95} x2={350} y2={115} />
      <Arrow x1={480} y1={80} x2={490} y2={80} />
      {/* Labels */}
      <text x={158} y={72} {...SUB}>HTTP</text>
      <text x={326} y={58} {...SUB}>Store</text>
      <text x={326} y={108} {...SUB}>Inference</text>
    </svg>
  );
}

// ── PayTrax: React/TS → Supabase Auth → PostgreSQL + RLS + PWA ────────────────
function PayTraxDiagram() {
  return (
    <svg viewBox="0 0 620 170" xmlns="http://www.w3.org/2000/svg" aria-label="PayTrax architecture diagram" role="img" style={{ width: '100%', maxWidth: 620 }}>
      <Defs />
      <Box x={10}  y={60} label="React + TypeScript"  sub="UI · Charts · PWA shell" />
      <Box x={190} y={10} label="Supabase Auth"        sub="Email / Session" />
      <Box x={190} y={110} w={130} label="PostgreSQL"  sub="Transactions · RLS" />
      <Box x={370} y={60} label="Supabase Platform"   sub="BaaS + Storage" />
      <Box x={500} y={60} label="Vercel"               sub="Hosting · CDN" />
      {/* Arrows */}
      <Arrow x1={150} y1={70} x2={190} y2={40} />
      <Arrow x1={150} y1={90} x2={190} y2={125} />
      <Arrow x1={320} y1={35} x2={370} y2={70} />
      <Arrow x1={320} y1={130} x2={370} y2={95} />
      <Arrow x1={500} y1={85} x2={500} y2={85} />
      <Arrow x1={460} y1={85} x2={500} y2={85} />
      {/* Labels */}
      <text x={165} y={62} {...SUB}>Auth</text>
      <text x={165} y={102} {...SUB}>Data</text>
    </svg>
  );
}

// ── BookMyCorner: Browser → EJS/Express → MongoDB + Passport + Cloudinary ────
function BookMyCornerDiagram() {
  return (
    <svg viewBox="0 0 650 170" xmlns="http://www.w3.org/2000/svg" aria-label="BookMyCorner architecture diagram" role="img" style={{ width: '100%', maxWidth: 650 }}>
      <Defs />
      <Box x={10}  y={60} label="Browser (EJS)"     sub="Server-rendered HTML" />
      <Box x={180} y={60} label="Express App"        sub="Routes · Controllers" />
      <Box x={360} y={10} label="MongoDB"            sub="Listings · Users · Reviews" />
      <Box x={360} y={70} label="Passport.js"        sub="Session Auth" />
      <Box x={360} y={130} w={130} label="Cloudinary"  sub="Image CDN" />
      <Box x={510} y={60} label="Netlify"            sub="Deployment" />
      {/* Arrows */}
      <Arrow x1={150} y1={85} x2={180} y2={85} />
      <Arrow x1={310} y1={70} x2={360} y2={35} />
      <Arrow x1={310} y1={85} x2={360} y2={90} />
      <Arrow x1={310} y1={100} x2={360} y2={145} />
      <Arrow x1={490} y1={90} x2={510} y2={85} />
      {/* Labels */}
      <text x={163} y={78} {...SUB}>HTTP</text>
    </svg>
  );
}

const diagrams = {
  minigpt:       MiniGPTDiagram,
  paytrax:       PayTraxDiagram,
  bookmycorner:  BookMyCornerDiagram,
};

function ArchDiagram({ variant }) {
  const Diagram = diagrams[variant];
  if (!Diagram) return null;
  return (
    <div
      className="rounded-xl border p-4 overflow-x-auto"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}
    >
      <Diagram />
    </div>
  );
}

export default ArchDiagram;
