import { motion } from "framer-motion";
import { CheckCircle, Brain, Briefcase, BarChart3 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <BarChart3 size={28} />,
      title: "Resume Score Analysis",
      desc: "Get an ATS-friendly score with actionable insights to improve your resume performance.",
    },
    {
      icon: <Brain size={28} />,
      title: "AI Skill Gap Detection",
      desc: "Identify missing skills based on your profile and industry requirements instantly.",
    },
    {
      icon: <Briefcase size={28} />,
      title: "Smart Job Matching",
      desc: "Get personalized job recommendations based on your resume and skills.",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "AI Suggestions",
      desc: "Receive smart suggestions to improve your resume and increase selection chances.",
    },
  ];
  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-24 px-4 md:px-10">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
            Powerful Features to Boost Your Career
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Everything you need to analyze, improve, and land your dream job
            faster.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="max-w-6xl mx-auto mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
            >
              <div className="text-blue-600 mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* EXTRA SECTION (WHY CHOOSE US) */}
        <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Why Choose Our Platform?
            </h2>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li>✅ AI-powered resume analysis</li>
              <li>✅ Real-time job recommendations</li>
              <li>✅ Industry-relevant skill suggestions</li>
              <li>✅ Easy-to-use dashboard</li>
            </ul>
          </div>

          {/* RIGHT MOCK CARD */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
            <div className="h-3 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="max-w-4xl mx-auto mt-20 bg-blue-600 text-white rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold">
            Ready to Improve Your Resume?
          </h2>
          <p className="mt-3 text-blue-100">
            Start analyzing your resume with AI and land better opportunities.
          </p>

          <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100">
            Get Started Now
          </button>
        </div>
      </div>
    </>
  );
};
export default Features;
