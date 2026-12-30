import type { CSSProperties, JSX, ReactNode } from 'react';
import { fill, type T } from '@/lib/i18n';
import './private-scenes.css';

// Moving drawings of what the private systems do. They stand in for the
// recordings that the public products have. Names and numbers are invented.
// `t` puts the words in the language of the page. Without it they stay in English.
export type Words = { t?: T };
export const english: T = text => text;

const INK = '#0a0a0a';
const LIME = '#cbff47';
const GREEN = '#00ef4a';
const BLUE = '#1d4ed8';
const AMBER = '#ffb020';
const NAVY = '#12305c';
const SEA = '#2f6fd6';

// When a part moves (d), for how long (t) and from where (x, y).
export const at = (d: number, more: { t?: number; x?: number; y?: number } = {}) =>
  ({
    '--d': `${d}s`,
    ...(more.t !== undefined && { '--t': `${more.t}s` }),
    ...(more.x !== undefined && { '--x': `${more.x}px` }),
    ...(more.y !== undefined && { '--y': `${more.y}px` }),
  }) as CSSProperties;

export function Art({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 840 520" role="img" aria-label={label} fontWeight="700" style={{ fontFamily: 'var(--font)' }}>
      {/* The label already tells it all, so the loose words are not read out. */}
      <g aria-hidden="true">{children}</g>
    </svg>
  );
}

const TICK = 'm-13 1 9 10 17-20';
// A map pin with its point at 0 0 and its head 46 higher.
const PIN = 'M0 0C-5-15-25-25-25-46a25 25 0 0 1 50 0C25-25 5-15 0 0z';

/* Collab Map, February: only the stores with coordinates reached the map. */
const COAST = 'M117 165Q112 140 141 116Q170 92 235 97Q300 102 330 92Q360 82 406 85Q452 88 473 109Q494 130 478 160Q462 190 450 208Q438 226 463 244Q488 262 481 303Q474 344 452 367Q430 390 380 382Q330 374 305 363Q280 352 255 369Q230 386 180 390Q130 394 110 372Q90 350 104 320Q118 290 100 260Q82 230 102 210Q122 190 117 165Z';

function FirstMap({ t = english }: Words) {
  const regions = [
    { name: t('North'), x: 84, fill: '#e0322b', dots: [[188, 150], [276, 134], [340, 168], [418, 140]] },
    { name: t('Centre'), x: 222, fill: '#00a63d', dots: [[164, 240], [246, 224], [322, 256], [404, 232]] },
    { name: t('South'), x: 378, fill: '#2558e6', dots: [[158, 326], [230, 344], [308, 326], [394, 336]] },
  ];
  return (
    <Art label={t('Drawing: a small map in a browser shows stores in red, green and blue by region, and four stores with no coordinates stay outside in a grey list')}>
      <clipPath id="ps-coast"><path d={COAST} /></clipPath>
      <rect x="39" y="19" width="482" height="466" rx="18" fill="#fff" stroke={INK} strokeWidth="6" />
      <path d="M36 78V37a21 21 0 0 1 21-21h446a21 21 0 0 1 21 21v41z" fill={INK} />
      {[70, 98, 126].map(x => <circle key={x} cx={x} cy="47" r="8" fill={LIME} />)}
      <text x="280" y="57" fontSize="28" fill="#fff" textAnchor="middle">{t('First map')}</text>
      <path d={COAST} fill="#eefccb" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <g clipPath="url(#ps-coast)" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round">
        <path d="M100 196C210 176 330 214 480 190M90 292C210 272 340 306 480 284" />
      </g>
      {regions.map((r, i) => (
        <g key={r.name} fill={r.fill}>
          {r.dots.map(([x, y], j) => <circle key={x} className="pop" style={{ animationDelay: `${0.1 + i * 0.28 + j * 0.07}s` }} cx={x} cy={y} r="16" />)}
          <circle cx={r.x} cy="432" r="12" />
          <text x={r.x + 22} y="442" fontSize="29" fill={INK}>{r.name}</text>
        </g>
      ))}
      <rect x="556" y="96" width="252" height="389" rx="14" fill="#d3d6cf" />
      <text x="682" y="144" fontSize="29" fill={INK} textAnchor="middle">{t('No coordinates')}</text>
      {[13, 14, 15, 16].map((store, i) => (
        <g key={store} transform={`translate(604 ${222 + i * 76})`}>
          <path d="M-28-46H184" stroke="#fff" strokeWidth="4" />
          <g className="ps-knock" style={at(1.15 + i * 0.35)}>
            <path d={PIN} transform="translate(0 24) scale(.94)" fill="#8d938a" />
            <text y="-9" fontSize="28" fill="#fff" textAnchor="middle">?</text>
          </g>
          <text x="42" y="1" fontSize="29" fill="#4a4f48">{fill(t('Store {n}'), { n: `${store}` })}</text>
        </g>
      ))}
    </Art>
  );
}

/* Collab Map, April: the same store in two bases is one pin. */
const sheets = [
  { brand: 'A', y: 20, rows: [1, 2] },
  { brand: 'B', y: 182, rows: [1, 3] },
  { brand: 'C', y: 344, rows: [2, 3] },
];
const pins: Record<number, [number, number]> = { 1: [560, 174], 2: [718, 290], 3: [604, 462] };
const trips = sheets.flatMap(s => s.rows.map((store, i) => {
  const [x, y] = [298, s.y + 74 + i * 46];
  const [px, py] = pins[store];
  const third = (px - x) / 3;
  return { key: `${s.brand}${store}`, store, x, y, dx: px - x, dy: py - y, start: 0.4 + (store - 1) * 0.95, line: `M${x} ${y}C${x + third} ${y} ${px - third} ${py} ${px} ${py}` };
}));

function OneMap({ t = english }: Words) {
  const brands: Record<string, string> = { A: t('Brand A'), B: t('Brand B'), C: t('Brand C') };
  const lines = (stroke: string) => trips.map(trip => <path key={trip.key} className="ps-draw" style={at(trip.start, { t: 0.9 })} pathLength={1} d={trip.line} stroke={stroke} />);
  return (
    <Art label={t('Drawing: the rows of three sheets, Brand A, Brand B and Brand C, travel to one map, and two rows of the same store become one pin')}>
      <clipPath id="ps-map"><rect x="432" y="20" width="372" height="468" rx="18" /></clipPath>
      <g fill="none" strokeWidth="6">{lines(INK)}</g>
      <g clipPath="url(#ps-map)">
        <rect x="432" y="20" width="372" height="468" fill={INK} />
        <path d="M420 96 820 60M420 236 820 212M420 386 820 372M490 0 512 520M640 0 650 520M760 0 768 520" fill="none" stroke="#33372d" strokeWidth="16" />
        <g fill="none" strokeWidth="6">{lines(LIME)}</g>
      </g>
      {sheets.map(s => (
        <g key={s.brand}>
          <rect x="39" y={s.y + 3} width="256" height="138" fill="#fff" stroke={INK} strokeWidth="6" />
          <path d={`M36 ${s.y}h262v51h-262z`} fill={INK} />
          <text x="56" y={s.y + 36} fontSize="29" fill="#fff">{brands[s.brand]}</text>
          <path d={`M39 ${s.y + 97}h256M98 ${s.y + 51}v90`} stroke={INK} strokeWidth="3" />
          {s.rows.map((store, i) => (
            <g key={store}>
              <text x="68" y={s.y + 84 + i * 46} fontSize="29" fill={INK} textAnchor="middle">{store}</text>
              <text x="114" y={s.y + 84 + i * 46} fontSize="28" fontWeight="500" fill={INK}>{fill(t('Store {n}'), { n: `${store}` })}</text>
            </g>
          ))}
        </g>
      ))}
      {trips.map(({ key, store, x, y, dx, dy, start }) => (
        <g key={key} className="ps-gone" style={at(start + 0.88)} opacity="0">
          <g className="ps-x" style={at(start, { t: 0.9, x: dx })}>
            <g className="ps-y" style={at(start, { t: 0.9, y: dy })}>
              <circle className="pop" style={{ animationDelay: `${start - 0.3}s` }} cx={x} cy={y} r="24" fill="#fff" stroke={INK} strokeWidth="5" />
              <text className="pop" style={{ animationDelay: `${start - 0.3}s` }} x={x} y={y + 10} fontSize="28" fill={INK} textAnchor="middle">{store}</text>
            </g>
          </g>
        </g>
      ))}
      {Object.entries(pins).map(([store, [x, y]]) => (
        <g key={store} transform={`translate(${x} ${y})`}>
          <g className="ps-drop" style={at(1.24 + (Number(store) - 1) * 0.95)}>
            <path d={PIN} transform="scale(1.8)" fill={LIME} stroke={INK} strokeWidth="4" />
            <circle r="8" fill={LIME} />
            <text y="-68" fontSize="42" fill={INK} textAnchor="middle">{store}</text>
          </g>
        </g>
      ))}
    </Art>
  );
}

/* Collab Map: the stops of a day get an order. `was` is the order they came in. */
const visits = [
  { x: 118, y: 424, was: 1 }, { x: 118, y: 218, was: 3 }, { x: 262, y: 96, was: 6 }, { x: 566, y: 96, was: 2 },
  { x: 722, y: 218, was: 5 }, { x: 722, y: 424, was: 7 }, { x: 414, y: 322, was: 4 },
];
const tangle = `M${[...visits].sort((a, b) => a.was - b.was).map(v => `${v.x} ${v.y}`).join('L')}`;
const CLEAN = 'M118 424V218H262V96H566V218H722V424H414V322';
const CLEAN_AT = [0, 206, 472, 776, 1054, 1260, 1670].map(n => 1.7 + (n / 1670) * 1.9);

function DayRoute({ t = english }: Words) {
  return (
    <Art label={t('Drawing: a tangled line between seven stops of a day disappears, the stops get new numbers and a clean route joins them in order')}>
      <clipPath id="ps-town"><rect x="36" y="20" width="768" height="462" rx="18" /></clipPath>
      <g clipPath="url(#ps-town)">
        <rect x="36" y="20" width="768" height="462" fill="#e4f7b4" />
        <rect x="414" y="218" width="152" height="104" fill="#a8e02a" />
        <path d="M118 0V520M262 0V520M414 0V520M566 0V520M722 0V520M0 96H840M0 218H840M0 322H840M0 424H840" fill="none" stroke="#fff" strokeWidth="30" />
      </g>
      <rect x="39" y="23" width="762" height="456" rx="16" fill="none" stroke={INK} strokeWidth="6" />
      <path d="M36 76V38a18 18 0 0 1 18-18h138v56z" fill={INK} />
      <text x="114" y="58" fontSize="30" fill="#fff" textAnchor="middle">{t('Monday')}</text>
      <g className="ps-gone" style={at(1.4)} opacity="0">
        <path className="ps-draw" style={at(0.15, { t: 1 })} pathLength={1} d={tangle} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
      </g>
      <path className="ps-draw" style={at(1.7, { t: 1.9 })} pathLength={1} d={CLEAN} fill="none" stroke={INK} strokeWidth="15" strokeLinejoin="round" />
      {visits.map((v, i) => (
        <g key={v.was} transform={`translate(${v.x} ${v.y})`}>
          <circle r="33" fill={INK} stroke="#fff" strokeWidth="6" />
          <text className="ps-gone" style={at(CLEAN_AT[i] - 0.1)} opacity="0" y="13" fontSize="36" fill="#fff" textAnchor="middle">{v.was}</text>
          <g className="pop" style={{ animationDelay: `${CLEAN_AT[i]}s` }}>
            <circle r="33" fill={LIME} stroke={INK} strokeWidth="6" />
            <text y="13" fontSize="36" fill={INK} textAnchor="middle">{i + 1}</text>
          </g>
        </g>
      ))}
    </Art>
  );
}

/* Spotters: a visit made with no signal waits, and is sent when it returns. */
function WaitingVisit({ t = english }: Words) {
  return (
    <Art label={t('Drawing: a phone with no signal keeps a visit that says Waiting, the signal comes back and the visit says Sent')}>
      <rect x="76" y="16" width="336" height="580" rx="50" fill={INK} />
      <rect x="92" y="32" width="304" height="560" rx="36" fill="#24272a" />
      <text x="116" y="78" fontSize="27" fill="#fff">Spotters</text>
      {[0, 1, 2, 3].map(i => {
        const bar = { x: 306 + i * 17, y: 72 - i * 8, width: 11, height: 8 + i * 8, rx: 2 };
        return <g key={i}><rect {...bar} fill="#6a6f6a" /><rect {...bar} className="ps-in" style={at(1.7 + i * 0.12)} fill={GREEN} /></g>;
      })}
      <rect x="110" y="108" width="268" height="390" rx="20" fill="#fff" />
      <rect x="126" y="124" width="236" height="154" rx="10" fill={LIME} />
      <path d="M176 262v-66h136v66" fill="#fff" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M160 196l16-42h136l16 42z" fill={INK} />
      <path d="M200 156l-8 40h28l4-40zM264 156l4 40h28l-8-40z" fill="#fff" />
      <path d="M196 262v-38h32v38M252 220h40v24h-40z" fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <text x="128" y="324" fontSize="33" fill={INK}>{fill(t('Store {n}'), { n: '7' })}</text>
      <text x="128" y="360" fontSize="28" fontWeight="500" fill="#4d4d4d">{t('Visit with 3 photos')}</text>
      <rect x="126" y="394" width="236" height="78" rx="14" fill="#dcdfda" />
      <rect className="ps-in" style={at(3.15)} x="126" y="394" width="236" height="78" rx="14" fill={GREEN} />
      <g className="pop" style={{ animationDelay: '3.35s' }}><path d={TICK} transform="translate(172 432) scale(1.15)" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
      <text className="ps-in" style={at(3.35)} x="206" y="445" fontSize="35" fill={INK}>{t('Sent')}</text>
      <g className="ps-gone" style={at(3.05)} opacity="0">
        <circle cx="168" cy="433" r="17" fill="none" stroke={INK} strokeWidth="5" />
        <path d="M168 433v-10" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path className="ps-hand" d="M168 433h8" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <text x="202" y="445" fontSize="35" fill={INK}>{t('Waiting')}</text>
      </g>
      <g fill="none" stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        <path d="M566 486 630 232 694 486" strokeWidth="12" />
        <path d="M614 296 668 384 580 430M646 296 592 384 680 430" strokeWidth="8" />
        {[46, 82, 118].map((r, i) => (
          <g key={r} className="ps-wave" style={at(1.5 + i * 0.18)}>
            <path d={`M${630 - r * 0.74} ${212 - r * 0.67}a${r} ${r} 0 0 0 0 ${r * 1.34}M${630 + r * 0.74} ${212 - r * 0.67}a${r} ${r} 0 0 1 0 ${r * 1.34}`} strokeWidth="11" />
          </g>
        ))}
      </g>
      <circle cx="630" cy="212" r="21" fill={INK} />
      <text className="ps-in" style={at(1.7)} x="630" y="72" fontSize="37" fill={INK} textAnchor="middle">{t('Signal is back')}</text>
      <text className="ps-gone" style={at(1.4)} opacity="0" x="630" y="72" fontSize="37" fill={INK} textAnchor="middle">{t('No signal')}</text>
      <g className="ps-gone" style={at(3)} opacity="0">
        <g className="ps-x" style={at(2.35, { t: 0.75, x: 300 })}><g className="ps-up" style={at(2.35, { t: 0.75, y: -92 })}>
          <g className="pop" style={{ animationDelay: '2.05s' }}>
            <rect x="300" y="279" width="60" height="50" rx="8" fill="#fff" stroke={INK} strokeWidth="6" />
            <path d="M314 297h32M314 312h20" stroke={INK} strokeWidth="5" />
          </g>
        </g></g>
      </g>
    </Art>
  );
}

/* SCE Core: the server lets a budget move only to the next allowed step. */
// The budget leaves Draft after 1.84 s and needs 2.76 s for the whole way.
const WAY = 'M146 142H698V386H146';
const PATH_AT = [0, 276, 552, 796, 1072, 1348].map(n => 1.84 + (n / 1348) * 2.76);

function OnePath({ t = english }: Words) {
  const path = [
    { name: t('Draft'), x: 146, y: 142 }, { name: t('In review'), x: 422, y: 142 }, { name: t('Approved'), x: 698, y: 142 },
    { name: t('In progress'), x: 698, y: 386 }, { name: t('Work done'), x: 422, y: 386 }, { name: t('Paid'), x: 146, y: 386 },
  ];
  return (
    <Art label={t('Drawing: a budget tries to jump from Draft to Paid and is stopped, then it goes through every step and reaches Paid')}>
      <path d="M146 142v244" stroke="#fff" strokeWidth="6" strokeDasharray="4 15" strokeLinecap="round" />
      <path d={WAY} fill="none" stroke="#6f90ea" strokeWidth="12" strokeLinejoin="round" />
      <path className="ps-draw" style={at(1.84, { t: 2.76 })} pathLength={1} d={WAY} fill="none" stroke="#fff" strokeWidth="12" strokeLinejoin="round" />
      {path.map((p, i) => (
        <g key={p.name}>
          <circle cx={p.x} cy={p.y} r="42" fill={BLUE} stroke="#6f90ea" strokeWidth="10" />
          <g className="pop" style={{ animationDelay: `${PATH_AT[i] - 0.12}s` }}>
            <circle cx={p.x} cy={p.y} r="47" fill="#fff" />
            {i < 5 && <path d={TICK} transform={`translate(${p.x} ${p.y}) scale(1.6)`} fill="none" stroke={BLUE} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
          <text x={p.x} y={p.y < 200 ? 66 : 482} fontSize="34" fill="#fff" textAnchor="middle">{p.name}</text>
        </g>
      ))}
      <g className="ps-shake" style={at(0.75)}>
        <rect x="42" y="235" width="208" height="58" rx="8" fill={AMBER} />
        <text x="146" y="275" fontSize="31" fill={INK} textAnchor="middle">{t('Not allowed')}</text>
      </g>
      <g className="ps-budget">
        <rect x="120" y="353" width="52" height="66" rx="6" fill="#fff" stroke={INK} strokeWidth="6" />
        <path d="M133 372h26M133 386h26M133 400h15" stroke={BLUE} strokeWidth="6" />
      </g>
    </Art>
  );
}

/* SCE Core: the same budget, read by two people with different rights. */
function PrivateMargin({ t = english }: Words) {
  const person = (x: number, name: string) => (
    <g>
      <rect x={x} y="16" width="356" height="284" rx="14" fill="#fff" />
      <path d={`M${x} 88V30a14 14 0 0 1 14-14h328a14 14 0 0 1 14 14v58z`} fill={INK} />
      <circle cx={x + 48} cy="42" r="12" fill="#fff" /><path d={`M${x + 24} 78c0-32 48-32 48 0z`} fill="#fff" />
      <text x={x + 90} y="64" fontSize="34" fill="#fff">{name}</text>
    </g>
  );
  const chip = <><circle cx="420" cy="414" r="27" fill="#fff" stroke={INK} strokeWidth="6" /><text x="420" y="424" fontSize="28" fill={INK} textAnchor="middle">20</text></>;
  return (
    <Art label={t('Drawing: the database sends the same budget to two people. The manager sees the cost and the margin, and the worker sees the cost and a lock in place of the margin')}>
      <path d="M420 414H218V296M420 414H622V296" fill="none" stroke="#6f90ea" strokeWidth="10" strokeLinejoin="round" />
      {person(40, t('Manager'))}
      {person(444, t('Worker'))}
      {[66, 470].map(x => (
        <g key={x} fontSize="40" fill={INK}>
          <text x={x} y="155">{t('Cost')}</text>
          <text x={x + 304} y="155" textAnchor="end">80</text>
          <path d={`M${x} 192h304`} stroke="#c6d1ec" strokeWidth="4" />
          <text x={x} y="260">{t('Margin')}</text>
        </g>
      ))}
      <text className="pop" style={{ animationDelay: '1.5s' }} x="370" y="260" fontSize="40" fill={INK} textAnchor="end">20</text>
      <g className="pop" style={{ animationDelay: '2.1s' }}>
        <rect x="674" y="210" width="100" height="72" rx="10" fill={AMBER} />
        <path d="M710 242v-7a14 14 0 0 1 28 0v7" fill="none" stroke={INK} strokeWidth="7" />
        <rect x="701" y="240" width="46" height="32" rx="6" fill={INK} />
      </g>
      <g className="ps-gone" style={at(1.4)} opacity="0">
        <g className="ps-side" style={at(0.25, { x: -202 })}><g className="ps-climb" style={at(0.85, { y: -84 })}>{chip}</g></g>
      </g>
      <g className="ps-back" style={at(1.6)}>{chip}</g>
      <path d="M326 374v82c0 42 188 42 188 0v-82z" fill="#fff" />
      <ellipse cx="420" cy="374" rx="94" ry="25" fill="#fff" stroke={BLUE} strokeWidth="6" />
      <text x="420" y="444" fontSize="33" fill={INK} textAnchor="middle">{t('Database')}</text>
    </Art>
  );
}

/* Casitas Cozumel: a bill lowers what is left only if the owner paid it. */
function WhoPaid({ t = english }: Words) {
  const payers = [
    { x: 40, who: t('Owner paid'), bill: t('Water'), cost: 20, note: t('Yes, it counts'), icon: 'M0-19C9-7 14-1 14 7a14 14 0 0 1-28 0C-14-1-9-7 0-19z' },
    { x: 436, who: t('Tenant paid'), bill: t('Power'), cost: 30, note: t('No, it does not'), icon: 'M5-21-14 5H-2L-6 21 14-6H2z' },
  ];
  const sum = [
    { name: t('Rent'), value: 100, x: 40, w: 200, d: 0 },
    { name: t('Expenses'), value: 20, x: 298, w: 246, d: 1.2 },
    { name: t('Left'), value: 80, x: 602, w: 198, d: 2.5 },
  ];
  return (
    <Art label={t('Drawing: the app asks if each bill counts as an expense. The water bill that the owner paid counts, the power bill that the tenant paid does not, and 80 of the 100 of rent are left')}>
      <path d="M330 90v34H222v24M510 90v34h108v24" fill="none" stroke={NAVY} strokeWidth="6" strokeLinejoin="round" />
      {payers.map(p => (
        <g key={p.who}>
          <rect x={p.x + 3} y="151" width="358" height="218" rx="14" fill="#fff" stroke={NAVY} strokeWidth="6" />
          <circle cx={p.x + 46} cy="184" r="11" fill={NAVY} /><path d={`M${p.x + 25} 216c0-28 42-28 42 0z`} fill={NAVY} />
          <text x={p.x + 82} y="211" fontSize="36" fill={NAVY}>{p.who}</text>
        </g>
      ))}
      {payers.map((p, i) => (
        <g key={p.who}>
          <g className="ps-slide" style={at(0.15 + i * 1.2, { x: 198 - i * 396, y: -209 })}>
            <rect x={p.x + 22} y="232" width="320" height="66" rx="10" fill="#bfe8e4" />
            <path d={p.icon} transform={`translate(${p.x + 52} 265)`} fill={SEA} />
            <text x={p.x + 82} y="277" fontSize="33" fill={NAVY}>{p.bill}</text>
            <text x={p.x + 324} y="277" fontSize="33" fill={NAVY} textAnchor="end">{p.cost}</text>
          </g>
          <text className="ps-in" style={at(0.9 + i * 1.2)} x={p.x + 24} y="342" fontSize="30" fill={NAVY}>{p.note}</text>
        </g>
      ))}
      <rect x="170" y="14" width="500" height="82" rx="14" fill={NAVY} />
      <text x="420" y="68" fontSize="38" fill="#fff" textAnchor="middle">{t('Count it as an expense?')}</text>
      {sum.map(({ name, value, x, w, d }) => (
        <g key={name} fill={d === 2.5 ? '#fff' : NAVY}>
          <rect x={x} y="404" width={w} height="84" rx="12" fill={d === 2.5 ? SEA : '#fff'} />
          <text x={x + 20} y="457" fontSize="31">{name}</text>
          <text className={d ? 'pop' : undefined} style={{ animationDelay: `${d}s` }} x={x + w - 20} y="459" fontSize="38" textAnchor="end">{value}</text>
        </g>
      ))}
      <path d="M256 446h26M560 437h26M560 455h26" stroke={NAVY} strokeWidth="7" />
    </Art>
  );
}

/* Casitas Cozumel: the current month is not finished, so it is not a drop. */
function OpenMonth({ t = english }: Words) {
  const rents: [string, number][] = [[t('Aug'), 80], [t('Sep'), 90], [t('Oct'), 90], [t('Nov'), 100], [t('Dec'), 40]];
  return (
    <Art label={t('Drawing: five bars show the rent of each month. The last one is low and looks like a drop, until it is marked as in progress')}>
      <text x="44" y="50" fontSize="36" fill={NAVY}>{t('Rent by month')}</text>
      {rents.map(([month, value], i) => {
        const x = 44 + i * 148;
        return (
          <g key={month}>
            {i === 4 && <path className="ps-in" style={at(2.4)} d={`M${x + 3} 316V141a8 8 0 0 1 8-8h98a8 8 0 0 1 8 8v175`} fill="none" stroke={SEA} strokeWidth="6" strokeDasharray="11 11" />}
            <path className={i === 4 ? 'ps-grow' : undefined} style={at(0.2)} d={`M${x} 430v${10 - value * 3}a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v${value * 3 - 10}z`} fill={SEA} />
            <text className={i === 4 ? 'ps-in' : undefined} style={at(0.6)} x={x + 60} y={474 - value * 3} fontSize="34" fill="#fff" textAnchor="middle">{value}</text>
            <text x={x + 60} y="482" fontSize="33" fill={NAVY} textAnchor="middle">{month}</text>
          </g>
        );
      })}
      <path d="M32 433H800" stroke={NAVY} strokeWidth="6" />
      <g className="ps-gone" style={at(2.2)} opacity="0">
        <path className="ps-draw" style={at(0.95, { t: 0.4 })} pathLength={1} d="M616 146 694 276" stroke={NAVY} strokeWidth="8" />
        <path className="ps-in" style={at(1.3)} d="M664 268l32 12 6-34" fill="none" stroke={NAVY} strokeWidth="8" strokeLinejoin="round" />
        <text className="ps-in" style={at(1.15)} x="696" y="98" fontSize="34" fill={NAVY} textAnchor="middle">{t('A drop?')}</text>
      </g>
      <g className="pop" style={{ animationDelay: '2.5s' }}>
        <rect x="586" y="58" width="220" height="58" rx="10" fill={NAVY} />
        <text x="696" y="98" fontSize="33" fill="#fff" textAnchor="middle">{t('In progress')}</text>
      </g>
    </Art>
  );
}

export const privateScenes: Record<string, (props: Words) => JSX.Element> = {
  'collab-first-map': FirstMap,
  'collab-one-map': OneMap,
  'collab-day-route': DayRoute,
  'collab-waiting-visit': WaitingVisit,
  'sce-one-path': OnePath,
  'sce-private-margin': PrivateMargin,
  'casitas-who-paid': WhoPaid,
  'casitas-open-month': OpenMonth,
};
