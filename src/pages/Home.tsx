import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import ServicesPricing from '../components/ServicesPricing';
import Industries from '../components/Industries';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import StickyEnquiryBar from '../components/StickyEnquiryBar';

export default function Home() {
  const [prefillRequirement, setPrefillRequirement] = useState<{ text: string; nonce: number } | null>(null);

  const prefillAndScroll = (text: string) => {
    setPrefillRequirement({ text, nonce: Date.now() });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-paper text-ink overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Projects
          onDiscussProject={(title) =>
            prefillAndScroll(`We are interested in a build similar to "${title}".`)
          }
        />
        <ServicesPricing
          onSelectService={(name, price) =>
            prefillAndScroll(`We would like to discuss ${name} (starting ${price}).`)
          }
        />
        <Industries
          onSelectIndustry={(_name, prefillText) => prefillAndScroll(prefillText)}
        />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact prefillRequirement={prefillRequirement} />
      </main>
      <Footer />
      <StickyEnquiryBar />
    </div>
  );
}
