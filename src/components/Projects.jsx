import ninwear from "../assets/projects/ninewear.jpg";
import whatnext from "../assets/projects/whatnext.jpg";
import burnmetrics from "../assets/projects/burnmetrics.jpg";
import hikingnation from "../assets/projects/hikingnation.jpg";
import hotelurvashi from "../assets/projects/hotelurvashi.jpg";

const projects = [
  {
    title: "Ninwear",
    category: "Shopify",
    image: ninwear,
    link: "https://ninwear.in",
  },
  {
    title: "WhatNext",
    category: "React",
    image: whatnext,
    link: "https://whatnext.in",
  },
  {
    title: "BurnMetrics",
    category: "React",
    image: burnmetrics,
  },
  {
    title: "Hiking Nation",
    category: "React",
    image: hikingnation,
    link: "https://hikingnation.in",
  },
  {
    title: "Hotel New Urvashi",
    category: "WordPress",
    image: hotelurvashi,
    link: "https://hotelnewurvashi.in",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-semibold mb-3">Selected Work</h2>

          <p className="text-gray-600">
            Production projects across web, e-commerce, and business platforms.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

const ProjectCard = ({ title, category, image, link }) => {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-gray-100">
      {/* Image */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-64 object-contain p-4 bg-gray-50"
      />

      {/* Category Badge */}
      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 text-xs rounded-full border">
        {category}
      </span>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition flex items-end">
        <div className="p-4 opacity-0 group-hover:opacity-100 transition">
          <h4 className="text-white font-medium mb-2">{title}</h4>

          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white underline"
            >
              Visit Website →
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
