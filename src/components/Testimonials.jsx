export default function Testimonials() {
  const testimonials = [
    {
      name: "Aarav Patel",
      role: "Startup Founder",
      quote:
        "This template saved us weeks. Clean code, stunning design, and super easy to customize.",
    },
    {
      name: "Elena Kovacs",
      role: "Product Designer",
      quote:
        "The visual quality is exactly what you'd expect from a premium SaaS landing page.",
    },
    {
      name: "Marcus Jensen",
      role: "Tech Lead",
      quote:
        "Fast, lightweight, and well-structured. Perfect foundation for any modern frontend.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
          Trusted by Creators Worldwide
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-md transition"
            >
              <p className="text-gray-600 italic mb-6">"{t.quote}"</p>
              <h3 className="text-lg font-semibold text-gray-800">{t.name}</h3>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
