import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { GraduationCap, X } from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CourseDetails from "./pages/CourseDetails";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AddCourse from "./pages/AddCourse";

// Global Login/Register Popup
function AuthPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("learnsphereAuthPopupShown");

    if (alreadyShown) return;

    // Don't show popup on Login or Register pages
    if (
      location.pathname === "/login" ||
      location.pathname === "/register" ||
      location.pathname.startsWith("/dashboard")
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setShowPopup(true);
      sessionStorage.setItem("learnsphereAuthPopupShown", "true");
    }, 10000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">

      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={() => setShowPopup(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 transition"
          aria-label="Close popup"
        >
          <X size={22} />
        </button>

        {/* Icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
          <GraduationCap size={32} />
        </div>

        {/* Content */}
        <div className="text-center">

          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Start Your Learning Journey!
          </h2>

          <p className="mb-6 text-gray-600">
            Create your free account and explore courses, track your progress,
            and unlock your learning potential with LearnSphere.
          </p>

          {/* Register Button */}
          <Link
            to="/register"
            onClick={() => setShowPopup(false)}
            className="mb-3 block w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Create Your Free Account
          </Link>

          {/* Login Button */}
          <Link
            to="/login"
            onClick={() => setShowPopup(false)}
            className="block w-full rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Already have an account? Login
          </Link>

          {/* Maybe Later */}
          <button
            onClick={() => setShowPopup(false)}
            className="mt-4 text-sm text-gray-500 hover:text-gray-800"
          >
            Maybe Later
          </button>

        </div>

      </div>

    </div>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/course-details/:courseId"
          element={<CourseDetails />}
        />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/admin" element={<AdminDashboard />} />

        {/* Add Course Page */}
        <Route
          path="/dashboard/add-course"
          element={<AddCourse />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <AuthPopup />

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;