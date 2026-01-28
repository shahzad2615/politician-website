import React, { useState } from "react";
import { 
  Scale, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowRight,
  Award,
  Clock,
  Send
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [hoveredLink, setHoveredLink] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Journey", href: "#journey" },
    { name: "Events", href: "#events" },
    { name: "Donations", href: "#donations" },
    { name: "Contact", href: "#contact" }
  ];

  const practiceAreas = [
    "Criminal Law",
    "Civil Law",
    "Corporate Law",
    "Family Law",
    "Property Law",
    "Constitutional Law"
  ];

  const socialLinks = [
    { Icon: Facebook, href: "#", label: "Facebook" },
    { Icon: Twitter, href: "#", label: "Twitter" },
    { Icon: Linkedin, href: "#", label: "LinkedIn" },
    { Icon: Instagram, href: "#", label: "Instagram" }
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)"
          }}
        ></div>
      </div>

      {/* Top Decorative Line with Animation */}
      <div className="h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1 - Brand & About */}
          <div className="space-y-6 transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center space-x-3 group">
              <div className="bg-white p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
                <Scale className="w-8 h-8 text-black" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Dagadu Londhe</h3>
                <p className="text-sm text-gray-400">ADVOCATE</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Defending justice with integrity, delivering results with excellence. 
              Over 25 years of legal expertise.
            </p>

            <div className="flex items-center space-x-2 text-sm">
              <Award className="w-5 h-5 text-white animate-pulse" />
              <span className="text-gray-300">Legal Excellence Since 1999</span>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b-2 border-white inline-block pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white flex items-center group transition-all duration-300"
                    onMouseEnter={() => setHoveredLink(index)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <ArrowRight 
                      className={
                        hoveredLink === index 
                          ? "w-4 h-4 mr-2 transform transition-transform duration-300 translate-x-2"
                          : "w-4 h-4 mr-2 transform transition-transform duration-300"
                      }
                    />
                    <span className="relative">
                      {link.name}
                      <span 
                        className={
                          hoveredLink === index
                            ? "absolute bottom-0 left-0 w-full h-0.5 bg-white transform origin-left transition-transform duration-300 scale-x-100"
                            : "absolute bottom-0 left-0 w-full h-0.5 bg-white transform origin-left transition-transform duration-300 scale-x-0"
                        }
                      ></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Practice Areas */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b-2 border-white inline-block pb-2">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index} className="flex items-start group">
                  <span className="text-white mr-2 transform group-hover:scale-150 transition-transform duration-300">•</span>
                  <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b-2 border-white inline-block pb-2">
              Get In Touch
            </h4>
            
            <div className="space-y-4">
              <a 
                href="tel:+919876543210" 
                className="flex items-center space-x-3 text-gray-400 hover:text-white group transition-colors duration-300"
              >
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+91 98765 43210</span>
              </a>

              <a 
                href="mailto:info@dagadulondhe.com" 
                className="flex items-center space-x-3 text-gray-400 hover:text-white group transition-colors duration-300"
              >
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="break-all">info@dagadulondhe.com</span>
              </a>

              <div className="flex items-start space-x-3 text-gray-400">
                <div className="bg-gray-800 p-2 rounded-lg mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>Mumbai, Maharashtra, India</span>
              </div>

              <div className="flex items-center space-x-3 text-gray-400">
                <div className="bg-gray-800 p-2 rounded-lg">
                  <Clock className="w-5 h-5" />
                </div>
                <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-4">
              <h5 className="text-sm font-semibold text-white mb-3">Newsletter</h5>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-gray-900 text-white px-4 py-3 pr-12 rounded-lg border border-gray-700 focus:border-white focus:outline-none transition-colors duration-300"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-black p-2 rounded-md hover:bg-gray-200 transition-all duration-300 hover:scale-110"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social, index) => {
              const SocialIcon = social.Icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-gray-900 p-3 rounded-full hover:bg-white text-white hover:text-black transform hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                >
                  <SocialIcon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © 2026 Dagadu Londhe. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Designed with justice in mind
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex items-center space-x-6 text-sm">
            <a href="#privacy" className="text-gray-400 hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <span className="text-gray-700">|</span>
            <a href="#terms" className="text-gray-400 hover:text-white transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-white text-black p-4 rounded-full shadow-2xl hover:shadow-white/20 transform hover:scale-110 transition-all duration-300 z-50 group"
        aria-label="Scroll to top"
      >
        <ArrowRight className="w-6 h-6 -rotate-90 group-hover:animate-bounce" />
      </button>
    </footer>
  );
};

export default Footer;