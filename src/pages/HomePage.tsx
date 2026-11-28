import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import FleetShowcase from '@/sections/FleetShowcase';
import EnquiryCTA from '@/sections/EnquiryCTA';
import LocateUs from '@/sections/LocateUs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FleetShowcase />
      <EnquiryCTA />
      <LocateUs />
    </>
  );
}
