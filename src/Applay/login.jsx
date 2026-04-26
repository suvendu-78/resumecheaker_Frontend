import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
const Login = () => {
  const [data, setData] = useState();
  const REmail = useRef();
  const RPassword = useRef();
  const Handel = (e) => {
    e.preventDefault();
    const info = {
      Email: REmail.current.value,
      Password: RPassword.current.value,
    };
    console.log(info);
  };
  console.log(data);
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          {/* HEADER */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-gray-500 mt-2 text-sm">
              Login to continue your journey
            </p>
          </div>

          {/* FORM */}
          <form className="mt-6 space-y-4" onSubmit={Handel}>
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
                placeholder="Enter your password"
                ref={RPassword}
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* REMEMBER + FORGOT */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>
              <span className="text-blue-600 cursor-pointer hover:underline">
                Forgot password?
              </span>
            </div>

            {/* BUTTON */}
            <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Login
            </button>
          </form>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-3 text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* SOCIAL LOGIN */}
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
            Don’t have an account?{" "}
            <span className="text-blue-600 cursor-pointer hover:underline">
              <NavLink to="/signup">Sign up</NavLink>
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
