import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Journeydata from "../Data/Journeydata";

const ITEMS_PER_SLIDE = 3;

const Journey = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const maxSlide = Math.ceil(Journeydata.length / ITEMS_PER_SLIDE) - 1;

  const visibleItems = Journeydata.slice(
    currentSlide * ITEMS_PER_SLIDE,
    currentSlide * ITEMS_PER_SLIDE + ITEMS_PER_SLIDE
  );

  return (
    <section id="journey" className="py-20 bg-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-16">
          My <span className="text-orange-400">Journey</span>
        </h2>

        <div className="relative grid md:grid-cols-3 gap-8">
          {visibleItems.map((item, i) => (
            <div key={i} className="bg-white text-black rounded-xl shadow-xl">
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-xl">{item.title}</h3>
                <p className="text-sm mt-2">{item.description}</p>
              </div>
            </div>
          ))}

          {/* Left Arrow */}
          <button
            disabled={currentSlide === 0}
            onClick={() => setCurrentSlide((s) => Math.max(s - 1, 0))}
            className="absolute -left-6 top-1/2 bg-orange-500 p-3 rounded-full disabled:opacity-40"
          >
            <ChevronLeft />
          </button>

          {/* Right Arrow */}
          <button
            disabled={currentSlide === maxSlide}
            onClick={() => setCurrentSlide((s) => Math.min(s + 1, maxSlide))}
            className="absolute -right-6 top-1/2 bg-orange-500 p-3 rounded-full disabled:opacity-40"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Journey;
