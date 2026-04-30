import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Issues from '@/components/Issues';
import Benefits from '@/components/Benefits';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <Issues />
      <Benefits />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
