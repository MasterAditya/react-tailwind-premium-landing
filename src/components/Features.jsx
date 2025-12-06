export default function Features() {
  const features = [
    {
      title: "Blazing Fast Setup",
      desc: "Start building immediately with a clean and optimized React + Tailwind environment.",
    },
    {
      title: "Modern UI Components",
      desc: "Ready-made sections designed to impress clients and users from the first scroll.",
    },
    {
      title: "100% Customizable",
      desc: "Change colors, text, layout, or add animations — everything is easy to extend.",
    },
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          What Makes This Template Powerful
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="p-8 border rounded-2xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {f.title}
              </h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
