const items = [
  { icon: "✎", title: "Easy to write", text: "A clean editor with nothing in your way. Write, add a cover and publish." },
  { icon: "☰", title: "Easy to read", text: "Fast pages, clear type and categories that help you find what you like." },
  { icon: "★", title: "Made to grow", text: "Track views and manage drafts from one simple dashboard." },
];

function WhyChoose() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="center">Why choose Inkly?</h2>
        <p className="center muted sub">Everything you need to share your voice, and nothing you don't.</p>
        <div className="grid-3">
          {items.map((item) => (
            <div className="feature" key={item.title}>
              <span className="feature-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p className="muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
