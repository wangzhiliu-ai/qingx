import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Contents from './sections/Contents';
import Market from './sections/Market';
import Concerns from './sections/Concerns';
import Pillars from './sections/Pillars';
import Isolation from './sections/Isolation';
import Compliance from './sections/Compliance';
import Benchmark from './sections/Benchmark';
import Guarantees from './sections/Guarantees';
import Cooperation from './sections/Cooperation';
import Process from './sections/Process';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navigation />
      <main>
        <Hero />
        <Contents />
        <Market />
        <Concerns />
        <Pillars />
        <Isolation />
        <Compliance />
        <Benchmark />
        <Guarantees />
        <Cooperation />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
