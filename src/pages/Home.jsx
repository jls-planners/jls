import Nav from '../components/layout/Nav';
import Footer from '../components/layout/Footer';
import MobileBar from '../components/layout/MobileBar';
import WhatsAppFab from '../components/layout/WhatsAppFab';
import Hero from '../components/sections/Hero';
import CredStrip from '../components/sections/CredStrip';
import Why from '../components/sections/Why';
import Services from '../components/sections/Services';
import PlotCheck from '../components/sections/PlotCheck';
import Tagline from '../components/sections/Tagline';
import Process from '../components/sections/Process';
import About from '../components/sections/About';
import Location from '../components/sections/Location';
import Faq from '../components/sections/Faq';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <CredStrip />
        <Why />
        <Services />
        <PlotCheck />
        <Tagline />
        <Process />
        <About />
        <Location />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <WhatsAppFab />
    </>
  );
}
