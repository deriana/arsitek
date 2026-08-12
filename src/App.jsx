import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Legality from './components/Legality';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Estimator from './components/Estimator';
import Management from './components/Management';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <About />
      <Legality />
      <Services />
      <Portfolio />
      <Process />
      <Estimator />
      <Management />
      <Contact />
      <Footer />
    </div>
  );
}
