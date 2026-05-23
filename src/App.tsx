import { useReveal } from './hooks';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { Services } from './components/Services';
import { About } from './components/About';
import { Team } from './components/Team';
import { Work } from './components/Work';
import { Testimonials } from './components/Testimonials';
import { Process } from './components/Process';
import { Clients } from './components/Clients';
import { Blog } from './components/Blog';
import { CTAStrip, Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  useReveal();

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <About />
        <Team />
        <Work />
        <Testimonials />
        <Process />
        <Clients />
        <Blog />
        <CTAStrip />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
