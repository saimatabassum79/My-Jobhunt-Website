import React, { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen mt-10 flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl max-w-4xl w-full grid md:grid-cols-2 overflow-hidden">
        
        {/* Left Image / Illustration */}
        <div className="hidden md:block">
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="auth illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Form Section */}
        <div className="p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">{isLogin ? "Login" : "Register"}</h2>
            <p className="text-gray-500 mt-2">{isLogin ? "Access your account" : "Create a new account"}</p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`px-4 py-2 rounded-t-lg font-medium ${isLogin ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-600"}`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`px-4 py-2 rounded-t-lg font-medium ${!isLogin ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-600"}`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            )}
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="********"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition"
            >
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          {/* Extra Links */}
          {isLogin && (
            <p className="text-gray-500 text-center mt-4">
              Don't have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-indigo-500 font-medium hover:underline"
              >
                Register
              </button>
            </p>
          )}
          {!isLogin && (
            <p className="text-gray-500 text-center mt-4">
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-indigo-500 font-medium hover:underline"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
