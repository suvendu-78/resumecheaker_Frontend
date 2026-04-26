const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-gray-300 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold text-white">ResumeAI</h2>
            <p className="mt-4 text-sm text-gray-400">
              AI-powered resume analyzer to boost your job chances and land your
              dream role faster.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-3">Product</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Features</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Dashboard</li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-3">Contact</h3>
            <p className="text-sm">📧 suvendubehera198@gmail.com</p>
            <p className="text-sm mt-2">📞 +91 7846967125</p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-700 mt-6 py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ResumeAI. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
