import React from "react";

const plans = [
  {
    id: 1,
    title: "Basic",
    subtitle: "Plan",
    price: "£20 /Month",
    icon: "https://csjroofing.com/wp-content/uploads/2025/05/icon_basic.png",
    description:
      "This plan is designed to offer essential maintenance at a competitive price. The services included are:",
    features: [
      {
        title: "Two Gutter Cleans Per Year",
        text: "We will clean and clear the gutters twice a year, ensuring proper water flow and preventing damage caused by blockages.",
      },
      {
        title: "One or Two Free Tile Replacements",
        text: "Up to 2 cracked or damaged tiles replaced free during inspection visits.",
      },
      {
        title: "Annual Roof Inspection",
        text: "A full roof inspection once a year to catch potential problems early.",
      },
      {
        title: "Priority Scheduling",
        text: "Members receive priority scheduling for any repairs beyond the basic plan.",
      },
    ],
    button: "Buy Now",
  },
  {
    id: 2,
    title: "Premium",
    subtitle: "Plan",
    price: "£30-£40 /Month",
    icon: "https://csjroofing.com/wp-content/uploads/2025/05/icon_premium.png",
    description:
      "The Premium Plan includes all the services of the Basic Plan, plus:",
    features: [
      {
        title: "Increased Tile Replacements",
        text: "Up to 4 free tile replacements per visit, depending on tier.",
      },
      {
        title: "Minor Roof Repairs",
        text: "Includes small repairs (patching leaks, flashing fixes, etc.).",
      },
      {
        title: "Emergency Call-Out Services",
        text: "Fast response in case of urgent issues like leaks or storm damage.",
      },
      {
        title: "Discount on Larger Repairs",
        text: "Premium members receive 10–15% discount on larger jobs.",
      },
      {
        title: "Flexible Payment Options",
        text: "Choose manageable payment plans for convenience.",
      },
    ],
    button: "Buy Now",
  },
];

export default function RoofCarePlan() {
  return (
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto px-4 text-center ">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-4">
          What Is the Roof Care Plan?
        </h2>
        <p className="max-w-2xl mx-auto mb-10 text-blue-950">
          We offer a Roof Care Plan for homeowners who want to keep regular
          checks on their roof and prevent surprise costs. Choose from essential
          or comprehensive cover with manageable monthly payments.
        </p>

        <h3 className="text-2xl font-semibold mb-8 bg-blue-300 rounded-4xl p-2 text-white">
          Roof Care Plan Pricing Structure
        </h3>

        {/* Plans */}
        <div className="grid gap-8 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className=" border border-blue-700 rounded-xl shadow-md p-6 text-left hover:shadow-lg transition"
          style={{background:'#1c3556'}}  >
              <img
                src={plan.icon}
                alt={plan.title}
                className="w-14 h-14 mb-4"
              />
              <h4 className="text-xl font-bold text-white">{plan.title}</h4>
              <p className="text-blue-200 mb-2">{plan.subtitle}</p>
              <h2 className="text-2xl font-semibold mb-4 text-white"
              >
                {plan.price}
              </h2>
              <p className="text-blue-100 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-green-400 font-bold mr-2">✔</span>
                    <p className="text-blue-100">
                      <strong className="text-white">{feature.title}:</strong>{" "}
                      {feature.text}
                    </p>
                  </li>
                ))}
              </ul>

              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition">
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
