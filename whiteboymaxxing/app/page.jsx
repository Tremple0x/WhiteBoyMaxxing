import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Tokenomics from "./components/Tokenomics";
import Roadmap from "./components/Roadmap";
import HowToBuy from "./components/HowToBuy";
import Community from "./components/Community";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Manifesto />
      <Tokenomics />
      <Roadmap />
      <HowToBuy />
      <Community />
      <Footer />
    </main>
  );
}
