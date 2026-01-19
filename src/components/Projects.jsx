import ninwear from "../assets/projects/ninewear.jpg";
import whatnext from "../assets/projects/whatnext.jpg";
import burnmetrics from "../assets/projects/burnmetrics.jpg";
import hikingnation from "../assets/projects/hikingnation.jpg";
import hotelurvashi from "../assets/projects/hotelurvashi.jpg";

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-24 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">
            Selected Work
          </h2>
          <p className="text-gray-600">
            Production projects across e-commerce, web apps, and business
            websites.
          </p>
        </div>

        {/* ================= SHOPIFY ================= */}

        <div className="mb-28">
          <h3 className="text-xl font-semibold mb-8">Shopify E-commerce</h3>

          <ProjectCard
            title="Ninwear"
            desc="High-performance Shopify fashion store with payment integration and conversion optimized layout."
            image={ninwear}
            live="https://ninwear.in"
          />
        </div>

        {/* ================= REACT ================= */}

        <div className="mb-28">
          <h3 className="text-xl font-semibold mb-8">React Applications</h3>

          <div className="grid md:grid-cols-2 gap-10">
            <ProjectCard
              title="WhatNext"
              desc="Production web platform built using React with optimized performance and responsive UI."
              image={whatnext}
              live="https://whatnext.in"
            />

            <ProjectCard
              title="BurnMetrics"
              desc="Fitness tracking platform with dashboard UI, backend integration and scalable architecture."
              image={burnmetrics}
            />

            <ProjectCard
              title="Hiking Nation"
              desc="Adventure-based website built with React focused on speed and mobile-first UX."
              image={hikingnation}
              live="https://hikingnation.in"
            />
          </div>
        </div>

        {/* ================= WORDPRESS ================= */}

        <div>
          <h3 className="text-xl font-semibold mb-8">WordPress Websites</h3>

          <ProjectCard
            title="Hotel New Urvashi"
            desc="Business hotel website built on WordPress with SEO optimization and responsive layout."
            image={hotelurvashi}
            live="https://hotelnewurvashi.in"
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;

// ================= CARD COMPONENT =================

const ProjectCard = ({ title, desc, image, live }) => {
  return (
    <div className="group border rounded-2xl overflow-hidden hover:border-black transition">
      {/* Image Container (Aspect Ratio Locked) */}
      <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="text-lg font-medium mb-2">{title}</h4>

        <p className="text-gray-600 text-sm mb-4">{desc}</p>

        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="text-sm underline hover:text-black"
          >
            Visit Website →
          </a>
        )}
      </div>
    </div>
  );
};
