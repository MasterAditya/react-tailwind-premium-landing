export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-gray-50 to-white">
      <h1 className="text-5xl font-bold mb-4 text-gray-800 leading-tight">
        Build Your Modern Landing Page Faster
      </h1>

      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        A premium, production-ready React + Tailwind template for freelancers,
        startups, and SaaS founders who want quality without wasting time.
      </p>

      <button className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg hover:bg-blue-700 transition">
        Get Started
      </button>
    </section>
  );
}
