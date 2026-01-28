import React, { useState, useEffect } from "react";
import { Menu, X, ChevronRight, Phone, Mail, Scale } from "lucide-react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ["home", "about", "journey", "events", "donations", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "HOME", href: "#home", id: "home" },
    { name: "ABOUT", href: "#about", id: "about" },
    { name: "JOURNEY", href: "#journey", id: "journey" },
    { name: "EVENTS", href: "#events", id: "events" },
    { name: "DONATIONS", href: "#donations", id: "donations" },
    { name: "CONTACT", href: "#contact", id: "contact" }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Info Bar - Desktop Only */}
      <div
        className={`hidden lg:block bg-black border-b border-white/10 transition-all duration-300 ${
          isScrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Contact Info */}
            <div className="flex items-center gap-8">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 text-sm group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <Phone size={14} />
                </div>
                <span className="font-light tracking-wide">+91 98765 43210</span>
              </a>

              <a
                href="mailto:info@dagadulondhe.com"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 text-sm group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <Mail size={14} />
                </div>
                <span className="font-light tracking-wide">info@dagadulondhe.com</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-xs uppercase tracking-widest font-light mr-2">
                Connect
              </span>

              <a
                href="#facebook"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>

              <a
                href="#twitter"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter size={14} />
              </a>

              <a
                href="#instagram"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>

              <a
                href="#linkedin"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black shadow-2xl shadow-black/50"
            : "bg-gradient-to-b from-black via-black/95 to-black/90"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 lg:h-24">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-4 group" onClick={(e) => handleNavClick(e, "#home")}>
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-white rounded-lg blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                
                {/* Logo Container */}
                <div className="relative w-14 h-14 lg:w-16 lg:h-16 bg-white rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-all duration-300 shadow-xl">
                  <Scale className="w-7 h-7 lg:w-8 lg:h-8 text-black" strokeWidth={1.5} />
                </div>
              </div>

              <div className="hidden sm:block">
                <div className="flex flex-col">
                  <span className="text-white font-bold text-xl lg:text-2xl tracking-tight leading-tight group-hover:tracking-wide transition-all duration-300">
                    Dagadu Londhe
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="h-px w-8 bg-gradient-to-r from-white/60 to-transparent"></span>
                    <p className="text-gray-400 text-xs lg:text-sm font-light tracking-widest uppercase">
                      Advocate
                    </p>
                  </div>
                </div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative px-5 py-3 text-white text-sm font-medium tracking-wide group overflow-hidden"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Background hover effect */}
                  <span className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
                  
                  {/* Active background */}
                  {activeSection === item.id && (
                    <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5"></span>
                  )}
                  
                  {/* Text */}
                  <span className={`relative z-10 transition-colors duration-300 ${
                    activeSection === item.id 
                      ? 'text-white' 
                      : 'group-hover:text-black'
                  }`}>
                    {item.name}
                  </span>
                  
                  {/* Bottom indicator */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-white transform transition-all duration-300 ${
                      activeSection === item.id 
                        ? 'scale-x-100 opacity-100' 
                        : 'scale-x-0 group-hover:scale-x-100 opacity-0 group-hover:opacity-100'
                    }`}
                  ></span>
                </a>
              ))}
              
              {/* CTA Button */}
              <button 
                onClick={(e) => handleNavClick(e, "#contact")}
                className="ml-4 relative group overflow-hidden bg-white px-6 py-3 rounded-lg text-black font-semibold text-sm tracking-wide shadow-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  SCHEDULE CONSULTATION
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold flex items-center gap-2">
                    SCHEDULE CONSULTATION
                    <ChevronRight size={16} className="translate-x-1" />
                  </span>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-12 h-12 flex items-center justify-center text-white focus:outline-none group"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 bg-white/10 rounded-lg border border-white/20 group-hover:bg-white/20 transition-all duration-300"></div>
              <div className="relative">
                {isMenuOpen ? (
                  <X className="w-6 h-6 transform rotate-90 transition-transform duration-300" />
                ) : (
                  <Menu className="w-6 h-6 transition-transform duration-300" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-b from-black to-gray-900 border-t border-white/10">
            <div className="px-4 sm:px-6 py-6 space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block px-5 py-4 text-white font-medium rounded-lg transition-all duration-300 transform border ${
                    activeSection === item.id
                      ? 'bg-white text-black border-white shadow-lg shadow-white/20'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:translate-x-2 hover:border-white/20'
                  }`}
                  style={{
                    animation: isMenuOpen ? `slideIn 0.3s ease-out ${index * 50}ms both` : 'none'
                  }}
                >
                  <span className="flex items-center justify-between">
                    <span className="tracking-wide">{item.name}</span>
                    {activeSection === item.id ? (
                      <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>
                    ) : (
                      <ChevronRight size={18} className="opacity-50" />
                    )}
                  </span>
                </a>
              ))}
              
              <button 
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full mt-4 bg-white px-6 py-4 rounded-lg text-black font-semibold shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
              >
                SCHEDULE CONSULTATION
                <ChevronRight size={18} />
              </button>

              {/* Mobile Contact Info */}
              <div className="pt-6 border-t border-white/10 mt-6 space-y-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 text-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone size={16} />
                  </div>
                  <span className="font-light">+91 98765 43210</span>
                </a>

                <a
                  href="mailto:info@dagadulondhe.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 text-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail size={16} />
                  </div>
                  <span className="font-light">info@dagadulondhe.com</span>
                </a>
              </div>

              {/* Mobile Social Links */}
              <div className="flex justify-center gap-3 pt-6 border-t border-white/10 mt-6">
                <a
                  href="#facebook"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#twitter"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#instagram"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#linkedin"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className="h-20 lg:h-24"></div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Header;