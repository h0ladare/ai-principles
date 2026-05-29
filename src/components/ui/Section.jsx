export default function Section({ id, tag, title, description, children }) {
  return (
    <div id={id} className="sec">
      <div className="sec-tag">{tag}</div>
      <h2 className="sec-title">{title}</h2>
      <p className="sec-desc">{description}</p>
      {children}
    </div>
  );
}
