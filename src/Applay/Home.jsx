const Home = () => {
  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-20 px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Analyze Your Resume <br /> with AI
            </h1>

            <p className="mt-4 text-gray-600 text-lg">
              Get ATS score, missing skills & job matches instantly
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Upload Resume
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100">
                Try Demo
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-4">
              <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-3 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg text-gray-800">
              Resume Score
            </h3>
            <p className="text-gray-600 mt-2 text-sm">
              Get ATS score to improve your resume performance
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg text-gray-800">
              Skill Gap Analysis
            </h3>
            <p className="text-gray-600 mt-2 text-sm">
              Identify missing skills and improve your chances
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg text-gray-800">
              Smart Job Matching
            </h3>
            <p className="text-gray-600 mt-2 text-sm">
              Get personalized job recommendations instantly
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-20 bg-white rounded-2xl shadow p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Boost your job search with our <br className="hidden md:block" />
            AI-powered Resume Analyzer
          </h2>

          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Upload Your Resume Now
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
