export default function Section({ id, title, sub, children }) {
  return (
    <section id={id}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="sec-sub">{sub}</p>
        {children}
      </div>
    </section>
  );
}
