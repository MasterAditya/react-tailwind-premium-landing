import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "Is this landing page fully responsive?",
      a: "Yes. Every section is built with Tailwind's responsive utilities to look perfect on mobile, tablet, and desktop.",
    },
    {
      q: "Can I customize the components?",
      a: "Absolutely. All components are modular, easy to edit, and follow clean code structure.",
    },
    {
      q: "Can I integrate it with my backend?",
      a: "Yes. This template is built with React and can easily connect to FastAPI, Node.js, Django, or any REST API.",
    },
    {
      q: "Do you offer post-delivery support?",
      a: "Yes. I provide optional paid support and upgrade sessions for clients who need long-term maintenance.",
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 bg-white rounded-xl p-6 shadow-sm"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex justify-between items-center text-left"
              >
                <span className="text-lg font-semibold text-gray-800">
                  {item.q}
                </span>
                <span className="text-xl text-gray-500">
                  {open === index ? "−" : "+"}
                </span>
              </button>

              {open === index && (
                <p className="mt-4 text-gray-600 leading-relaxed">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
