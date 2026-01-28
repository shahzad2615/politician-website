import React from "react";
import { useEffect, useState } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero"; 
import About from "./Components/About";
import Journey from "./Components/Journey";   // ✅ COMPONENT
import Pressrelease from "./Components/Pressrelease";
import Photogallery from "./Components/Photogallery";
import Videogallery from "./Components/Videogallery";
import Events from "./Components/Events";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Donations from "./Components/Donations";
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        isScrolled={isScrolled}
      />
       <Hero />
      {/* <Contact/>
      <About />
      <Journey />        ✅ ONLY COMPONENT */}
      {/* <Pressrelease />
      <Photogallery/>
      <Videogallery/>
      <Events/>
      <Donations/>

      <Contact/> */}
      <Footer /> 
    </>
  );
};

export default App;
