const Contact = () => {
  return (
    <section id="contact" className="py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-semibold mb-5">
          Let’s Build Something Solid
        </h2>

        <p className="text-gray-600 mb-8">yourmail@gmail.com</p>

        <div className="flex justify-center gap-8">
          <a
            href="https://github.com/yourusername"
            className="underline hover:text-black"
          >
            GitHub
          </a>

          <a href="https://linkedin.com" className="underline hover:text-black">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
