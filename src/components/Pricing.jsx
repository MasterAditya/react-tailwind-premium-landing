export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      desc: "Perfect for testing ideas and small projects.",
      features: [
        "Basic components",
        "Email support",
        "Community access",
        "Single-page layout",
      ],
    },
    {
      name: "Pro",
      price: "$29",
      desc: "Best for growing startups and serious freelancers.",
      highlight: true,
      features: [
        "Everything in Starter",
        "Premium UI components",
        "Reusable sections",
        "Faster performance",
        "Advanced customization",
      ],
    },
    {
      name: "Enterprise",
      price: "$99",
      desc: "For high-scale businesses and custom requirements.",
      features: [
        "Dedicated support",
        "Custom integrations",
        "Multiple layout options",
        "Performance optimization",
      ],
    },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
          Simple, Transparent Pricing
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl border shadow-sm transition ${
                p.highlight
                  ? "bg-blue-600 text-white shadow-blue-300/50 scale-[1.02]"
                  : "bg-white"
              }`}
            >
              <h3 className="text-2xl font-bold mb-4">{p.name}</h3>
              <p className="text-4xl font-extrabold mb-4">{p.price}</p>
              <p
                className={`mb-6 ${
                  p.highlight ? "text-blue-100" : "text-gray-600"
                }`}
              >
                {p.desc}
              </p>

              <ul className="space-y-3 mb-8">
                {p.features.map((f, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-2 ${
                      p.highlight ? "text-white" : "text-gray-700"
                    }`}
                  >
                    <span className="text-green-500 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-medium transition ${
                  p.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
