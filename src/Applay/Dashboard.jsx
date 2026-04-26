import { BarChart3, Briefcase, Brain, FileText } from "lucide-react";

const DashBoard = () => {
  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-24 px-4 md:px-8">
        {/* HEADER */}
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Track your resume performance and job insights
          </p>
        </div>

        {/* STATS CARDS */}
        <div className="max-w-7xl mx-auto mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon={<BarChart3 />} title="Resume Score" value="78 / 100" />
          <Card icon={<Briefcase />} title="Job Matches" value="24 Jobs" />
          <Card icon={<Brain />} title="Skills Missing" value="5 Skills" />
          <Card icon={<FileText />} title="Resumes Uploaded" value="3 Files" />
        </div>

        {/* MAIN GRID */}
        <div className="max-w-7xl mx-auto mt-10 grid gap-8 lg:grid-cols-3">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">
            {/* SKILL GAP */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Skill Gap Analysis
              </h2>

              <div className="flex flex-wrap gap-3">
                <Tag text="Redux" type="bad" />
                <Tag text="TypeScript" type="bad" />
                <Tag text="Docker" type="bad" />
                <Tag text="React" type="good" />
                <Tag text="Node.js" type="good" />
              </div>
            </div>

            {/* JOB MATCHES */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Job Matches
              </h2>

              <div className="space-y-4">
                <JobCard role="Frontend Developer" match="75%" />
                <JobCard role="MERN Developer" match="85%" />
                <JobCard role="Backend Developer" match="70%" />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">
            {/* AI SUGGESTIONS */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                AI Suggestions
              </h2>

              <ul className="space-y-3 text-sm text-gray-600">
                <li>✔ Add more backend projects</li>
                <li>✔ Include REST API keywords</li>
                <li>✔ Improve project descriptions</li>
              </ul>
            </div>

            {/* UPLOAD CTA */}
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold">Upload New Resume</h2>
              <p className="text-blue-100 mt-2 text-sm">
                Get updated insights and improve your score instantly.
              </p>

              <button className="mt-4 px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100">
                Upload Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashBoard;

function Card({ icon, title, value }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4">
      <div className="text-blue-600">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
      </div>
    </div>
  );
}

function Tag({ text, type }) {
  return (
    <span
      className={`px-3 py-1 text-sm rounded-full ${
        type === "bad"
          ? "bg-red-100 text-red-600"
          : "bg-green-100 text-green-600"
      }`}
    >
      {text}
    </span>
  );
}

function JobCard({ role, match }) {
  return (
    <div className="flex justify-between items-center border p-4 rounded-xl">
      <div>
        <h3 className="font-medium text-gray-800">{role}</h3>
        <p className="text-sm text-gray-500">Match Score</p>
      </div>
      <span className="text-blue-600 font-semibold">{match}</span>
    </div>
  );
}
