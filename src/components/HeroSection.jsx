import Button from "./Button";
import heroImg from "../images/hero-illustration.jpg";

function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="hero-pill">Modern publishing platform</span>
          <h1>
            Create, Read, <span className="accent">Inspire.</span>
          </h1>
          <p>
            Inkly is a calm home for writers and curious readers. Publish your
            ideas in minutes and discover stories worth your time.
          </p>
          <div className="hero-actions">
            <Button to="/dashboard/create-post">Start writing</Button>
            <Button to="/posts" variant="outline">
              Browse posts
            </Button>
          </div>
        </div>
        <div className="hero-art">
          <img
            src={heroImg}
            alt="Writers and readers collaborating around a floating blog article card"
            className="hero-img"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
