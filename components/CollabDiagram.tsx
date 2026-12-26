// How Collab Map works, drawn like a notebook sketch. It stands in for a
// screenshot because the system is private. Boxes are HTML so the text keeps
// its size on phones; only the wires are SVG.
function Wires({ paths, children }: { paths: string[]; children: string }) {
  return (
    <div className="flow-wires">
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" fill="none" stroke="currentColor">
        {paths.map(d => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
      </svg>
      <span>{children}</span>
    </div>
  );
}

export default function CollabDiagram() {
  return (
    <div
      className="flow"
      role="img"
      aria-label="Diagram: Collab Map reads one Airtable base per brand and joins them store by store. Managers see the result on a map with live updates; reps, in a phone app. GPS trails and proof of visits are stored in Supabase with PostGIS. Routes are optimized in four passes: nearest neighbour, 2-opt, Or-opt and 3-opt."
    >
      <div className="flow-row">
        {['Brand A', 'Brand B', 'Brand C'].map(brand => (
          <div key={brand} className="flow-box">
            <strong>{brand}</strong>
            <span>Airtable</span>
          </div>
        ))}
      </div>
      <Wires paths={['M50 0 C50 24 150 16 150 40', 'M150 0 V40', 'M250 0 C250 24 150 16 150 40']}>store by store</Wires>
      <div className="flow-box flow-core">
        <strong>Collab Map</strong>
        <span>one record per store</span>
      </div>
      <Wires paths={['M150 0 C150 24 75 16 75 40', 'M150 0 C150 24 225 16 225 40']}>two views</Wires>
      <div className="flow-row flow-row-2">
        <div className="flow-box">
          <strong>Live map</strong>
          <span>for managers</span>
        </div>
        <div className="flow-box">
          <strong>Rep app</strong>
          <span>on the phone</span>
        </div>
      </div>
      <Wires paths={['M225 0 C225 24 150 16 150 40']}>check-ins</Wires>
      <div className="flow-box flow-store">
        <strong>Supabase + PostGIS</strong>
        <span>GPS trails, proof of visits</span>
      </div>
      <p className="flow-note">
        routes: {['nearest neighbour', '→ 2-opt', '→ Or-opt', '→ 3-opt'].map(step => <span key={step}>{step} </span>)}
      </p>
    </div>
  );
}
