import type { T } from '@/lib/i18n';

// Drawings for the projects that cannot be photographed: these systems are
// private, so the picture explains what they do instead of showing them.

// A steady pseudo-random series: the same dots on every build.
function dots(count: number, w: number, h: number) {
  let seed = 11;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const bell = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.28318 * rnd());
  const towns = Array.from({ length: 26 }, () => [rnd() * w, rnd() * h, 24 + rnd() * 80]);
  let d = '';
  for (let i = 0; i < count; i++) {
    const [x, y, r] = towns[Math.floor(rnd() * towns.length)];
    d += `M${Math.round(x + bell() * r)} ${Math.round(y + bell() * r * 0.8)}h0`;
  }
  return d;
}

// The last three stops are inside the phone.
const stops = [[70, 372], [168, 238], [292, 300], [368, 132], [478, 226], [612, 176], [588, 300], [706, 262]];

// How far along the route each stop is, from 0 to 1, so a stop appears when the
// line reaches it.
const steps = stops.map(([x, y], i) => (i ? Math.hypot(x - stops[i - 1][0], y - stops[i - 1][1]) : 0));
const total = steps.reduce((a, b) => a + b);
const reach = steps.map((_, i) => steps.slice(0, i + 1).reduce((a, b) => a + b) / total);

// The map and the app that came after it: one route that starts on the map and
// goes on inside a phone.
function RouteMap({ t }: { t: T }) {
  const line = `M${stops.map(p => p.join(' ')).join('L')}`;
  const all = dots(1100, 840, 520);
  const pins = (from: number, to: number, on: string, off: string) =>
    stops.slice(from, to).map(([x, y], i) => {
      const end = i + from === 0 || i + from === stops.length - 1;
      return <circle key={x} className="pop" style={{ animationDelay: `${reach[i + from] * 2.4}s` }} cx={x} cy={y} r={end ? 25 : 19} strokeWidth="8" fill={end ? off : on} stroke={end ? on : off} />;
    });
  return (
    <svg viewBox="0 0 840 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label={t('Drawing: a route joins stores on a map full of dots and goes on inside a phone, where the visit is saved')} style={{ fontFamily: 'var(--font)' }}>
      <clipPath id="phone-screen"><rect x="542" y="62" width="216" height="396" rx="24" /></clipPath>
      <path d={all} stroke="#0a0a0a" strokeWidth="4.5" strokeLinecap="round" />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path className="go" pathLength={1} d={line} stroke="#cbff47" strokeWidth="26" />
        <path className="go" pathLength={1} d={line} stroke="#0a0a0a" strokeWidth="10" />
      </g>
      {pins(0, 5, '#cbff47', '#0a0a0a')}
      <rect x="530" y="50" width="240" height="420" rx="36" fill="#0a0a0a" />
      <g clipPath="url(#phone-screen)">
        <rect x="542" y="62" width="216" height="396" fill="#1d1f1d" />
        <path d={all} stroke="#8b908b" strokeWidth="4" strokeLinecap="round" />
        <path className="go" pathLength={1} d={line} fill="none" stroke="#1d1f1d" strokeWidth="26" strokeLinejoin="round" />
        <path className="go" pathLength={1} d={line} fill="none" stroke="#00ef4a" strokeWidth="10" strokeLinejoin="round" />
        {pins(5, 8, '#00ef4a', '#1d1f1d')}
        <g className="rise">
        <rect x="556" y="366" width="188" height="78" rx="14" fill="#fff" />
        <circle cx="581" cy="405" r="17" fill="#00ef4a" />
        <path d="m573 405 6 7 11-13" fill="none" stroke="#0a0a0a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="605" y="414" fontSize="27" fontWeight="700" fill="#0a0a0a">{t('Saved')}</text>
        </g>
      </g>
    </svg>
  );
}

function Budget({ t }: { t: T }) {
  return (
    <svg viewBox="0 0 840 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label={t('Drawing: a budget is approved, its PDF goes out by email, and a bar warns when a job spends more than approved')} style={{ fontFamily: 'var(--font)' }}>
      <g transform="rotate(-3 250 300)">
        <rect x="80" y="40" width="330" height="520" rx="10" fill="#fff" />
        <text x="116" y="104" fontSize="32" fontWeight="700" fill="#000">{t('Budget')}</text>
        {[230, 180, 250, 150, 210].map((w, i) => <rect key={w} x="116" y={138 + i * 28} width={w} height="10" rx="5" fill="#a9bbe6" />)}
        <text x="116" y="322" fontSize="24" fontWeight="700" fill="#000">{t('Total')}</text>
        <rect x="262" y="304" width="110" height="18" rx="4" fill="#a9bbe6" />
        <g transform="rotate(-8 250 420)"><g className="stamp">
          <rect x="140" y="376" width="222" height="72" rx="10" fill="#fff" stroke="#1d4ed8" strokeWidth="6" />
          <text x="251" y="424" fontSize="36" fontWeight="800" fill="#1d4ed8" textAnchor="middle">{t('Approved')}</text>
        </g></g>
      </g>
      <path className="late one" d="M440 170h42M466 152l18 18-18 18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="late two">
      <rect x="512" y="80" width="270" height="180" rx="10" fill="#fff" />
      <text x="530" y="124" fontSize="27" fill="#000">{t('Sent by email')}</text>
      <rect x="530" y="142" width="190" height="9" rx="4" fill="#c6d1ec" />
      <rect x="530" y="164" width="130" height="9" rx="4" fill="#c6d1ec" />
      <rect x="528" y="188" width="238" height="52" rx="7" fill="#e9eefb" />
      <text x="542" y="223" fontSize="27" fontWeight="700" fill="#000">{t('budget.pdf')}</text>
      </g>
      <text x="512" y="328" fontSize="27" fontWeight="700" fill="#fff">{t('Spent on the job')}</text>
      <rect x="512" y="346" width="270" height="32" rx="6" fill="#fff" />
      <path className="late three" d="M712 346h42a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-42z" fill="#ffb020" />
      <path d="M712 336v52" stroke="#000" strokeWidth="5" />
      <g className="late three" fontSize="27" fill="#fff">
        <text x="512" y="420">{t('Over budget:')}</text>
        <text x="512" y="452">{t('a warning is sent')}</text>
      </g>
    </svg>
  );
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

function RentGrid({ t }: { t: T }) {
  return (
    <svg viewBox="0 0 840 520" preserveAspectRatio="xMinYMin slice" role="img" aria-label={t('Drawing: a table of houses and months, where a filled square is a month paid and an empty one is a month still missing')} style={{ fontFamily: 'var(--font)' }}>
      {months.map((m, i) => <text key={m} x={222 + i * 88} y="52" fontSize="25" fontWeight="600" fill="#12305c" textAnchor="middle">{t(m)}</text>)}
      {[7, 5, 7, 6, 7].map((paid, row) => (
        <g key={row}>
          <path d={`M44 ${128 + row * 88}v-26l24-20 24 20v26z`} fill="#12305c" />
          <text x="112" y={118 + row * 88} fontSize="27" fontWeight="700" fill="#12305c">{row + 1}</text>
          {months.map((m, i) => (
            <rect key={m} className="pop" style={{ animationDelay: `${i * 0.22 + row * 0.05}s` }} x={190 + i * 88} y={76 + row * 88} width="64" height="58" rx="8" strokeWidth="5" stroke="#2f6fd6" fill={i < paid ? '#2f6fd6' : 'none'} strokeDasharray={i < paid ? undefined : '9 9'} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export const drawings: Partial<Record<string, (props: { t: T }) => React.JSX.Element>> = {
  'collab-map': RouteMap,
  'sce-core': Budget,
  'casitas-cozumel': RentGrid,
};
