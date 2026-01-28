import React from "react";
const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        <img
          src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7"
          className="rounded-2xl shadow-xl"
        />

        <div className="space-y-6 text-gray-700">
          <p>
            Originally hailing from Himachal Pradesh, I was born on
            2 December 1960...
          </p>
          <p>
            Associated with ABVP and BJYM, elected MLA and served
            various leadership roles...
          </p>
          <button className="bg-orange-500 text-white px-8 py-3 rounded">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
