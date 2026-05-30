import Hero from './Hero';
import FeaturedStays from './FeaturedStays';
import PopularDestinations from './PopularDestinations';

export default function Home() {
  return (
    <main className="page page--home">
      <Hero />
      <FeaturedStays />
      <PopularDestinations />
    </main>
  );
}
