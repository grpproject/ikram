import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Login functionality will be connected with the backend.");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">

      <div className="max-w-6xl w-full grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-12 text-white">

          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-xl font-bold">
                L
              </div>

              <span className="text-2xl font-bold">
                LearnSphere
              </span>
            </Link>
          </div>

          <div className="my-12">

            <span className="inline-block bg-white/15 border border-white/20 px-4 py-2 rounded-full text-sm mb-6">
              🚀 Your learning journey starts here
            </span>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Welcome Back to Your
              <span className="text-indigo-200"> Learning Journey.</span>
            </h1>

            <p className="text-indigo-100 text-lg leading-8 max-w-lg">
              Continue learning, develop new skills, and take the next step
              toward achieving your goals.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  📚
                </div>

                <div>
                  <h3 className="font-semibold">
                    Learn Something New
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Explore courses across multiple categories
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  🎯
                </div>

                <div>
                  <h3 className="font-semibold">
                    Track Your Progress
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Stay motivated and achieve your goals
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  🏆
                </div>

                <div>
                  <h3 className="font-semibold">
                    Build Your Future
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Learn practical skills for your career
                  </p>
                </div>
              </div>

            </div>
          </div>

          <p className="text-indigo-200 text-sm">
            Learn today. Grow tomorrow.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="lg:hidden mb-10">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                  L
                </div>

                <span className="text-xl font-bold text-slate-900">
                  Learn<span className="text-indigo-600">Sphere</span>
                </span>
              </Link>
            </div>

            <div className="mb-8">

              <p className="text-indigo-600 font-semibold text-sm mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                Sign In
              </h2>

              <p className="text-slate-500">
                Enter your credentials to access your account.
              </p>

            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3.5 pr-20 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">

                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-indigo-600"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() => alert("Forgot password functionality will be added later.")}
                  className="text-indigo-600 font-medium hover:text-indigo-800"
                >
                  Forgot Password?
                </button>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-0.5"
              >
                Sign In →
              </button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8">

              <div className="flex-1 h-px bg-slate-200"></div>

              <span className="text-sm text-slate-400">
                Welcome to LearnSphere
              </span>

              <div className="flex-1 h-px bg-slate-200"></div>

            </div>

            {/* Register */}
            <p className="text-center text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Create Account
              </Link>
            </p>

            {/* Back to Home */}
            <div className="text-center mt-6">
              <Link
                to="/"
                className="text-sm text-slate-400 hover:text-indigo-600 transition"
              >
                ← Back to Home
              </Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;