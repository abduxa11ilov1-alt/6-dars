import { PenIcon, BookIcon, SparkIcon } from "./Icons";

const items = [
  {
    Icon: PenIcon,
    title: "Easy to write",
    text: "A distraction-free editor with cover images, drafts, and instant publishing.",
  },
  {
    Icon: BookIcon,
    title: "Easy to read",
    text: "Fast pages, crisp typography, and smart categories that surface great stories.",
  },
  {
    Icon: SparkIcon,
    title: "Made to grow",
    text: "Track views, edit posts anytime, and manage everything from one dashboard.",
  },
];

function WhyChoose() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="center">Why choose Inkly?</h2>
        <p className="center muted sub">
          Everything you need to share your voice, and nothing you don't.
        </p>
        <div className="grid-3">
          {items.map(({ Icon, title, text }) => (
            <div className="feature" key={title}>
              <span className="feature-icon">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
