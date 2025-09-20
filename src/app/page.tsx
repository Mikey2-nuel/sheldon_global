import Navbar from './components/navbar';
import Hero from './components/hero';
import Services from './components/services';
import AboutUs from './components/about-us';
import ListOfInvestmentPlans from './components/list-of-investment-plans';
import ChooseUs from './components/choose-us';
import BitcoinConverter from './components/bitcoin-converter';
import Footer from './components/footer';
import '../app/styles/globals.css'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <AboutUs />
      <ListOfInvestmentPlans />
      <ChooseUs />
      <BitcoinConverter />
      <Footer />
    </>
  );
}
