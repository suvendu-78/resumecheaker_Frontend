import { useState } from "react";
import { NavLink } from "react-router-dom";
const Head = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">ResumeAI</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600"
                }
              >
                Home
              </NavLink>
            </li>

            <li className="hover:text-blue-600 cursor-pointer">
              <NavLink
                to="/features"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600"
                }
              >
                Features
              </NavLink>
            </li>

            <li className="hover:text-blue-600 cursor-pointer">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600"
                }
              >
                Dashboard
              </NavLink>
            </li>
            <li className="hover:text-blue-600 cursor-pointer">
              <NavLink
                to="/price"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600"
                }
              >
                Pricing
              </NavLink>
            </li>
          </ul>

          {/* Buttons */}
          <div className="hidden md:flex space-x-3">
            <button className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50">
              <NavLink to="/login">Login Login</NavLink>
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              <NavLink to="/UploadResume">Upload Resume</NavLink>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white px-4 pb-4 shadow-md">
            <ul className="flex flex-col space-y-3 text-gray-700 font-medium">
              <li>Home</li>
              <li>Features</li>
              <li>Dashboard</li>
              <li>Pricing</li>
            </ul>

            <div className="mt-4 flex flex-col space-y-2">
              <button className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">
                Login
              </button>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg">
                Upload Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Head;
