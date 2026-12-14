import Hero from '@/sections/Hero';
import FleetShowcase from '@/sections/FleetShowcase';
import Services from '@/sections/Services';
import About from '@/sections/About';
import EnquiryCTA from '@/sections/EnquiryCTA';
import LocateUs from '@/sections/LocateUs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FleetShowcase />
      <Services />
      <About />
      <EnquiryCTA />
      <LocateUs />
    </>
  );
}
