
export function PageHead({ title, lead, kicker }) {
  return (
    <div className="page-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function SectionTitle({ kicker, children, id }) {
  return (
    <div className="section-title">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{children}</h2>
    </div>
  );
}

