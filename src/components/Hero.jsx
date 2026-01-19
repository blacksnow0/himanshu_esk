const Hero = () => {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-100 to-white"></div>

      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Small Intro Tag */}
        <span className="inline-block mb-6 px-4 py-1 text-sm rounded-full border text-gray-600">
          Available for Freelance & Projects
        </span>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Building{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-500">
            production-ready
          </span>{" "}
          web experiences
        </h1>

        {/* Sub Text */}
        <p className="max-w-2xl mx-auto text-gray-600 mb-10">
          I design and develop scalable web applications, modern e-commerce
          platforms, and high-performance business websites.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <a
            href="#projects"
            className="bg-black text-white px-8 py-3 rounded-lg hover:scale-105 transition-transform"
          >
            View Live Work
          </a>

          <a
            href="https://github.com/blacksnow0"
            target="_blank"
            rel="noreferrer"
            className="border px-8 py-3 rounded-lg hover:bg-black hover:text-white transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
