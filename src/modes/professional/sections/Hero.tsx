import { identity } from '../../../data/content';
import { ScrollTransformVideo } from '../ScrollTransformVideo';

export function Hero() {
  return (
    <section className="pro-hero" aria-labelledby="hero-name">
      <h1 id="hero-name" className="visually-hidden">
        {identity.fullName} — {identity.tagline}
      </h1>
      <ScrollTransformVideo />
    </section>
  );
}
