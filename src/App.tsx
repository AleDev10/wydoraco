import About from "./components/About";
import Differentials from "./components/Differentials";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Locations from "./components/Locations";
import Products from "./components/Products";
import Services from "./components/Services";
import Training from "./components/Training";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
         <Services />
         <Training />
         <Differentials />
         <Locations/>
      </main>
    </>
  );
}
