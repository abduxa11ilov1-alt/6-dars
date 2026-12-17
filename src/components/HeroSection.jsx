import Button from "./Button";

function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>
            Create, Read, <span className="accent">Inspire.</span>
          </h1>
          <p>
            Inkly is a home for writers and curious readers. Publish your ideas
            in minutes and find stories worth your time.
          </p>
          <div className="hero-actions">
            <Button to="/dashboard/create-post">Start writing</Button>
            <Button to="/posts" variant="outline">Browse posts</Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-card">
            <span className="art-line w60" />
            <span className="art-line w90" />
            <span className="art-line w75" />
            <span className="art-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
