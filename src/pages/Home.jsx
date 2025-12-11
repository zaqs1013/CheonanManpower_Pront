import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import FlowCards from "../components/FlowCards/FlowCards";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <div className="site-container">
      <Header />
      <Hero />
      <Services />
      <FlowCards />
      <Footer />
    </div>
  );
}
