import type { CSSProperties, JSX } from 'react';
import { Art, at, english, type Words } from './PrivateScenes';

// Moving drawings of the jobs that start by themselves (data/automations.ts).
// Names and amounts are invented.

const TICK = 'm-15 1 11 12 20-23';
// When a part grows from its own centre (class pop).
const after = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
// An envelope 96 wide and 68 high, with its corner at 0 0.
const ENVELOPE = 'M3 3h90v62H3zM3 6l45 34L93 6';

/* Sally Dress: the payment has the amount of the order, so two emails go out. */
function Order({ t = english }: Words) {
  const ink = '#2e2624';
  const wine = '#8a2f43';
  const cards = [{ name: t('Order'), y: 36 }, { name: t('Card payment'), y: 318 }];
  const mails = [{ name: t('To the customer'), y: 60 }, { name: t('To the owner'), y: 294 }];
  return (
    <Art label={t('Drawing: an order and its card payment have the same amount, so one email goes to the customer and another to the owner')}>
      {cards.map((c, i) => (
        <g key={c.name} className={i ? 'ps-in' : undefined} style={at(0.5)}>
          <rect x="39" y={c.y + 3} width="318" height="160" rx="12" fill="#fff" stroke={ink} strokeWidth="6" />
          <text x="66" y={c.y + 60} fontSize="35" fill={ink}>{c.name}</text>
          <text x="66" y={c.y + 130} fontSize="58" fill={wine}>S/ 189</text>
        </g>
      ))}
      <g fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round">
        <path className="ps-in" style={at(0.9)} d="M198 206v108" />
        {mails.map((m, i) => <path key={m.name} className="ps-draw" style={at(1.7 + i * 0.5, { t: 0.45 })} pathLength={1} d={`M246 260H372C422 260 380 ${m.y + 83} 444 ${m.y + 83}`} />)}
      </g>
      <g transform="translate(198 260)">
        <circle className="pop" style={after(1.05)} r="46" fill={wine} stroke={ink} strokeWidth="6" />
        <path className="ps-draw" style={at(1.4, { t: 0.25 })} pathLength={1} d={TICK} transform="scale(1.35)" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {mails.map((m, i) => (
        <g key={m.name} className="pop" style={after(2.1 + i * 0.5)}>
          <rect x="447" y={m.y + 3} width="354" height="160" rx="12" fill={ink} />
          <path d={ENVELOPE} transform={`translate(474 ${m.y + 24}) scale(.78)`} fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
          <text x="474" y={m.y + 131} fontSize="35" fill="#fff">{m.name}</text>
        </g>
      ))}
    </Art>
  );
}

/* Entre Fios & Trilhas: an answered questionnaire opens a record and sends two emails. */
function Answer({ t = english }: Words) {
  const ink = '#17352a';
  const cream = '#fbf8e6';
  const pink = '#f48bab';
  const options = [t('Crafts'), t('Trails'), t('Rest')];
  const mails = [t('To the organiser'), t('To Ana')];
  return (
    <Art label={t('Drawing: a questionnaire is answered and sent, a record for Ana appears, and two emails go out, one to the organiser and one to Ana')}>
      <rect x="39" y="39" width="336" height="442" rx="16" fill={cream} stroke={ink} strokeWidth="6" />
      <text x="68" y="98" fontSize="35" fill={ink}>{t('I like…')}</text>
      {options.map((o, i) => (
        <g key={o} transform={`translate(66 ${124 + i * 82})`}>
          {i < 2 && <rect className="ps-in" style={at(0.3 + i * 0.45)} width="282" height="66" rx="10" fill={pink} />}
          <rect width="282" height="66" rx="10" fill="none" stroke={ink} strokeWidth="4" />
          <rect x="21" y="18" width="30" height="30" rx="6" fill={cream} stroke={ink} strokeWidth="4" />
          {i < 2 && <g className="pop" style={after(0.35 + i * 0.45)}><path d={TICK} transform="translate(34 33) scale(.6)" fill="none" stroke={ink} strokeWidth="9" /></g>}
          <text x="64" y="45" fontSize="33" fill={ink}>{o}</text>
        </g>
      ))}
      <g className="ps-shake" style={at(1.3)}>
        <rect x="66" y="384" width="282" height="70" rx="10" fill={ink} />
        <text x="207" y="430" fontSize="35" fill={cream} textAnchor="middle">{t('Send')}</text>
      </g>
      <g className="ps-in" style={at(1.65)}><g className="ps-slide" style={at(1.75, { x: -400, y: 160 })}>
        <rect x="447" y="39" width="354" height="196" rx="16" fill={cream} stroke={ink} strokeWidth="6" />
        <circle cx="505" cy="98" r="33" fill={ink} />
        <circle cx="505" cy="88" r="12" fill={cream} /><path d="M482 120c0-28 46-28 46 0z" fill={cream} />
        <text x="556" y="111" fontSize="42" fill={ink}>Ana</text>
        <g className="pop" style={{ animationDelay: '2.5s' }}>
          <rect x="648" y="70" width="132" height="56" rx="28" fill={pink} />
          <text x="714" y="109" fontSize="33" fill={ink} textAnchor="middle">{t('New')}</text>
        </g>
        <path d="M476 166h300M476 199h196" stroke={ink} strokeWidth="13" strokeLinecap="round" opacity=".22" />
      </g></g>
      {mails.map((m, i) => (
        <g key={m} className="pop" style={after(2.9 + i * 0.4)}>
          <rect x="444" y={268 + i * 112} width="360" height="96" rx="12" fill={pink} />
          <path d={ENVELOPE} transform={`translate(464 ${290 + i * 112}) scale(.76)`} fill="none" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
          <text x="554" y={328 + i * 112} fontSize="32" fontStretch="88%" fill={ink}>{m}</text>
        </g>
      ))}
    </Art>
  );
}

/* Kenhion Allen: a change is checked step by step, with a trial order at two sizes. */
function Change({ t = english }: Words) {
  const gold = '#f2c04a';
  const checks = [t('Code'), t('Prices'), t('Order'), t('On a phone'), t('Accessibility')];
  const field = (x: number, y: number, w: number, d: number) => (
    <g key={`${x} ${y}`} strokeLinecap="round" strokeWidth="18">
      <path d={`M${x} ${y}h${w}`} stroke="#3b3b3b" />
      <path className="ps-draw" style={at(d, { t: 0.3 })} pathLength={1} d={`M${x} ${y}h${w}`} stroke={gold} />
    </g>
  );
  return (
    <Art label={t('Drawing: a trial order is filled in on a computer and on a phone, and five checks (code, prices, order, phone and accessibility) turn green one after another')}>
      <rect x="39" y="59" width="410" height="292" rx="16" fill="#1f1f1f" stroke="#fff" strokeWidth="6" />
      <path d="M190 354h108l14 62H176z" fill="#fff" /><path d="M136 416h216" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      <text x="72" y="122" fontSize="35" fill="#fff">{t('Trial order')}</text>
      {field(80, 164, 230, 1.1)}{field(80, 206, 180, 1.3)}{field(80, 248, 206, 1.5)}
      <rect x="72" y="284" width="130" height="38" rx="8" fill={gold} />
      <rect x="341" y="167" width="166" height="310" rx="24" fill="#1f1f1f" stroke="#fff" strokeWidth="6" />
      <rect x="329" y="155" width="190" height="334" rx="34" fill="none" stroke="#111" strokeWidth="18" />
      {field(374, 236, 100, 2)}{field(374, 278, 76, 2.15)}{field(374, 320, 90, 2.3)}
      <rect x="366" y="386" width="116" height="38" rx="8" fill={gold} />
      {checks.map((c, i) => {
        const y = 82 + i * 90;
        return (
          <g key={c}>
            <circle cx="566" cy={y} r="25" fill="none" stroke="#6b6b6b" strokeWidth="5" />
            <g className="pop" style={after([0.3, 0.7, 1.8, 2.6, 3][i])}>
              <circle cx="566" cy={y} r="28" fill="#22c55e" />
              <path d={TICK} transform={`translate(564 ${y})`} fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="608" y={y + 12} fontSize="33" fontStretch="88%" fill="#fff">{c}</text>
          </g>
        );
      })}
    </Art>
  );
}

export const automationScenes: Record<string, (props: Words) => JSX.Element> = {
  order: Order,
  answer: Answer,
  change: Change,
};
