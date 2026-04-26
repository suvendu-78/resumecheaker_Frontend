const Price = () => {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      desc: "Perfect for getting started",
      features: ["1 Resume Analysis", "Basic ATS Score", "Limited Job Matches"],
      highlight: false,
    },
    {
      name: "Pro",
      price: "₹199/mo",
      desc: "Best for job seekers",
      features: [
        "Unlimited Resume Analysis",
        "Advanced ATS Insights",
        "Smart Job Matching",
        "Skill Gap Analysis",
        "Priority Support",
      ],
      highlight: true,
    },
    {
      name: "Premium",
      price: "₹399/mo",
      desc: "For serious professionals",
      features: [
        "Everything in Pro",
        "AI Resume Builder",
        "1:1 Career Guidance",
        "Interview Preparation",
      ],
      highlight: false,
    },
  ];

  return (
    <>
      <div className="bg-gray-50 py-20 px-4">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-4 text-gray-600">
            Choose the plan that fits your needs and start improving your resume
            today.
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="max-w-6xl mx-auto mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 shadow transition hover:shadow-xl ${
                plan.highlight ? "bg-blue-600 text-white scale-105" : "bg-white"
              }`}
            >
              {/* PLAN NAME */}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="text-sm mt-1 opacity-80">{plan.desc}</p>

              {/* PRICE */}
              <div className="mt-6">
                <span className="text-3xl font-bold">{plan.price}</span>
              </div>

              {/* FEATURES */}
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    ✔ {feature}
                  </li>
                ))}
              </ul>

              {/* BUTTON */}
              <button
                className={`mt-6 w-full py-2 rounded-lg font-medium ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-100"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Price;
