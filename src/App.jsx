import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FeaturesGrid from "./components/Features/FeaturesGrid";
import Cta from "./components/Cta/Cta";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <FeaturesGrid />
      <Cta />
      <Footer />
    </div>
  );
};

export default App;
