import { NavLink } from "react-router-dom";
import { useRef, useState } from "react";
const Signup = () => {
  const [paas, setPass] = useState();
  const [cpass, setCpass] = useState();
  const RName = useRef();
  const REmail = useRef();
  const RPassword = useRef();
  const RCPassword = useRef();
  const Handel = (e) => {
    e.preventDefault();
    const info = {
      Name: RName.current.value,
      Email: REmail.current.value,
      Password: RPassword.current.value,
    };
    setPass(info);
    console.log(info);
    setCpass(RCPassword.current.value);
  };
  console.log(cpass);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Sign up to start analyzing your resume
          </p>
        </div>

        {/* FORM */}
        <form className="mt-6 space-y-4" onSubmit={Handel}>
          {/* NAME */}
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              ref={RName}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              ref={REmail}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Create password"
              ref={RPassword}
              className={`w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none ${
                cpass && cpass === paas?.Password
                  ? "border-gray-300 focus:ring-blue-500"
                  : "border-red-500 focus:ring-red-500"
              }`}
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="text-sm text-gray-600">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              ref={RCPassword}
              className={`w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none ${
                cpass && cpass === paas?.Password
                  ? "border-gray-300 focus:ring-blue-500"
                  : "border-red-500 focus:ring-red-500"
              }`}
            />
          </div>

          {/* TERMS */}
          <div className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1" />
            <p className="text-gray-600">
              I agree to the{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                Terms & Conditions
              </span>
            </p>
          </div>

          {/* BUTTON */}
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Sign Up
          </button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* SOCIAL */}
        <div className="space-y-3">
          <button className="w-full py-2 border rounded-lg hover:bg-gray-100">
            Continue with Google
          </button>
          <button className="w-full py-2 border rounded-lg hover:bg-gray-100">
            Continue with GitHub
          </button>
        </div>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">
            <NavLink to="/login">Login</NavLink>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
