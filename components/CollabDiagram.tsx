import type { T } from '@/lib/i18n';

// How Collab Map works. It stands in for a screenshot because the system is
// private. Boxes are HTML so the text keeps its size on phones; only the wires
// are SVG.
function Wires({ paths }: { paths: string[] }) {
  return (
    <div className="flow-wires">
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" fill="none" stroke="currentColor">
        {paths.map(d => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
      </svg>
    </div>
  );
}

export default function CollabDiagram({ t }: { t: T }) {
  return (
    <div
      className="flow"
      role="img"
      aria-label={t('Diagram: Collab Map reads one Airtable base per brand and joins them store by store. Managers see the result on a map with live updates; reps, on their phones. GPS trails and proof of visits are stored in Supabase with PostGIS. Routes are optimized in four passes: nearest neighbour, 2-opt, Or-opt and 3-opt.')}
    >
      <div className="flow-row">
        {[t('Brand A'), t('Brand B'), t('Brand C')].map(brand => (
          <div key={brand} className="flow-box">
            <strong>{brand}</strong>
            <span>Airtable</span>
          </div>
        ))}
      </div>
      <Wires paths={['M50 0 C50 24 150 16 150 40', 'M150 0 V40', 'M250 0 C250 24 150 16 150 40']} />
      <div className="flow-box flow-core">
        <strong>Collab Map</strong>
        <span>{t('one record per store, two views')}</span>
      </div>
      <Wires paths={['M150 0 C150 24 75 16 75 40', 'M150 0 C150 24 225 16 225 40']} />
      <div className="flow-row flow-row-2">
        <div className="flow-box">
          <strong>{t('Live map')}</strong>
          <span>{t('for managers')}</span>
        </div>
        <div className="flow-box">
          <strong>{t('Rep view')}</strong>
          <span>{t('on the phone')}</span>
        </div>
      </div>
      <Wires paths={['M225 0 C225 24 150 16 150 40']} />
      <div className="flow-box">
        <strong>Supabase + PostGIS</strong>
        <span>{t('check-ins, GPS trails, proof of visits')}</span>
      </div>
      <p className="flow-note">{t('Routes are improved in four passes: nearest neighbour, 2-opt, Or-opt and 3-opt.')}</p>
    </div>
  );
}
