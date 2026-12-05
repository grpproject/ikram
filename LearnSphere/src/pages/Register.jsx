import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    alert("Registration functionality will be connected with the backend.");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">

      <div className="max-w-6xl w-full grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-12 text-white">

          {/* Logo */}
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

          {/* Main Content */}
          <div className="my-12">

            <span className="inline-block bg-white/15 border border-white/20 px-4 py-2 rounded-full text-sm mb-6">
              ✨ Start Your Journey
            </span>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Invest in Yourself.
              <span className="text-indigo-200">
                {" "}Build Your Future.
              </span>
            </h1>

            <p className="text-indigo-100 text-lg leading-8 max-w-lg">
              Join a community of learners and discover courses that help
              you develop valuable skills and achieve your goals.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  🎓
                </div>

                <div>
                  <h3 className="font-semibold">
                    Quality Learning
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Learn from structured courses
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  📈
                </div>

                <div>
                  <h3 className="font-semibold">
                    Grow Your Skills
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Develop skills for your future
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  🌎
                </div>

                <div>
                  <h3 className="font-semibold">
                    Learn Anytime
                  </h3>

                  <p className="text-indigo-200 text-sm">
                    Access learning at your own pace
                  </p>
                </div>
              </div>

            </div>

          </div>

          <p className="text-indigo-200 text-sm">
            Your future begins with one step.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="lg:hidden mb-8">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                  L
                </div>

                <span className="text-xl font-bold text-slate-900">
                  Learn<span className="text-indigo-600">Sphere</span>
                </span>
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-7">

              <p className="text-indigo-600 font-semibold text-sm mb-3">
                JOIN LEARNSPHERE
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                Create Account
              </h2>

              <p className="text-slate-500">
                Create your account and start learning today.
              </p>

            </div>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-4">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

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
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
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
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-20 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Minimum 6 characters
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Terms */}
              <div className="pt-1">

                <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">

                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-indigo-600"
                  />

                  <span>
                    I agree to the{" "}
                    <span className="text-indigo-600 font-medium">
                      Terms & Conditions
                    </span>{" "}
                    and{" "}
                    <span className="text-indigo-600 font-medium">
                      Privacy Policy
                    </span>
                  </span>

                </label>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-0.5"
              >
                Create Account →
              </button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-slate-200"></div>

              <span className="text-sm text-slate-400">
                Already a member?
              </span>

              <div className="flex-1 h-px bg-slate-200"></div>

            </div>

            {/* Login */}
            <p className="text-center text-slate-600">

              Already have an account?{" "}

              <Link
                to="/login"
                className="font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Sign In
              </Link>

            </p>

            {/* Home */}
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

export default Register;