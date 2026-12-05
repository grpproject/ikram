import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  GraduationCap,
  UserRound,
  Check,
  ChevronDown,
  Video,
  Smartphone,
  Award,
  AlertCircle,
  Code2,
  Database,
  Brain,
  Palette,
  BriefcaseBusiness,
  FileText,
  LoaderCircle,
} from "lucide-react";

function CourseDetails() {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch course from Django backend
  useEffect(() => {
  const fetchCourse = async () => {
    setLoading(true);
    setError("");
    setCourse(null);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/courses/${courseId}/`
      );

      if (response.status === 404) {
        setCourse(null);
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to fetch course details.");
      }

      const data = await response.json();

      setCourse(data.course);
    } catch (err) {
      console.error(err);
      setError("Unable to load course details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  fetchCourse();
}, [courseId]);


  // Demo curriculum based on course category
  const topicsByCategory = {
    "Web Development": [
      "HTML Fundamentals",
      "CSS and Responsive Design",
      "JavaScript Programming",
      "Web Development Tools",
      "Building Interactive Websites",
      "Practical Projects",
    ],

    "Python Programming": [
      "Python Fundamentals",
      "Variables and Data Types",
      "Conditions and Loops",
      "Functions",
      "Object-Oriented Programming",
      "Practical Python Projects",
    ],

    "Data Analytics": [
      "Introduction to Data Analytics",
      "Data Collection and Cleaning",
      "Spreadsheet Analysis",
      "Data Visualization",
      "Dashboard Development",
      "Practical Data Projects",
    ],

    "Artificial Intelligence": [
      "Introduction to Artificial Intelligence",
      "AI Fundamentals",
      "Machine Learning Concepts",
      "Data and AI Applications",
      "AI Tools and Technologies",
      "Practical AI Projects",
    ],

    "UI/UX Design": [
      "Design Fundamentals",
      "Color Theory",
      "Typography",
      "User Interface Design",
      "User Experience Principles",
      "Practical Design Projects",
    ],

    "Business & Management": [
      "Business Fundamentals",
      "Management Principles",
      "Planning and Strategy",
      "Business Operations",
      "Decision Making",
      "Practical Case Studies",
    ],
  };

  // Category icon mapping
  const categoryIcons = {
    "Web Development": Code2,
    "Python Programming": Code2,
    "Data Analytics": Database,
    "Artificial Intelligence": Brain,
    "UI/UX Design": Palette,
    "Business & Management": BriefcaseBusiness,
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">

          <LoaderCircle
            size={48}
            className="animate-spin text-indigo-600 mx-auto mb-5"
          />

          <h2 className="text-xl font-semibold text-slate-800">
            Loading Course...
          </h2>

          <p className="text-slate-500 mt-2">
            Please wait while we load the course details.
          </p>

        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="text-center bg-white p-10 rounded-2xl shadow-sm max-w-md">

          <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-5">
            <AlertCircle size={32} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Something Went Wrong
          </h1>

          <p className="mt-3 text-slate-500">
            {error}
          </p>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 transition"
          >
            <ArrowLeft size={18} />
            Back to Courses
          </Link>

        </div>
      </div>
    );
  }

  // Course not found
  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">

        <div className="w-20 h-20 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
          <BookOpen size={40} />
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          Course Not Found
        </h1>

        <p className="mt-3 text-slate-500 max-w-md">
          The course you are looking for does not exist or is no longer available.
        </p>

        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 transition"
        >
          <ArrowLeft size={18} />
          Explore Courses
        </Link>

      </div>
    );
  }

  // Curriculum
  const topics =
    topicsByCategory[course.category] || [
      "Introduction and Fundamentals",
      "Important Concepts",
      "Core Skills",
      "Tools and Technologies",
      "Practical Applications",
      "Real-World Projects",
    ];

  // Price formatting
  const formattedPrice = Number(course.price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const CategoryIcon =
    categoryIcons[course.category] || BookOpen;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16">

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-indigo-300 hover:text-white text-sm transition"
          >
            <ArrowLeft size={16} />
            Back to Courses
          </Link>

          <div className="grid lg:grid-cols-3 gap-12 items-center mt-8">

            {/* COURSE INFORMATION */}
            <div className="lg:col-span-2">

              <div className="flex flex-wrap gap-3">

                <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 text-indigo-300 px-4 py-2 text-sm">
                  <CategoryIcon size={16} />
                  {course.category}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                  <GraduationCap size={16} />
                  {course.level}
                </span>

              </div>

              <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight">
                {course.title}
              </h1>

              <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-300">

                {course.duration && (
                  <span className="inline-flex items-center gap-2">
                    <Clock size={17} />
                    {course.duration}
                  </span>
                )}

                <span className="inline-flex items-center gap-2">
                  <GraduationCap size={17} />
                  {course.level}
                </span>

                <span className="inline-flex items-center gap-2">
                  <UserRound size={17} />
                  {course.instructor}
                </span>

              </div>

              <div className="mt-6">
                Created by{" "}
                <span className="font-semibold text-white">
                  {course.instructor}
                </span>
              </div>

            </div>

            {/* COURSE IMAGE */}
            <div className="rounded-3xl overflow-hidden shadow-2xl">

              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="w-full h-72 object-cover"
                />
              ) : (
                <div className="w-full h-72 bg-gradient-to-br from-indigo-500 to-purple-600 flex flex-col items-center justify-center">

                  <CategoryIcon
                    size={80}
                    className="text-white"
                  />

                  <p className="text-white font-semibold text-xl mt-5">
                    {course.category}
                  </p>

                </div>
              )}

            </div>

          </div>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-8">

            {/* WHAT YOU WILL LEARN */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                What You'll Learn
              </h2>

              <div className="grid md:grid-cols-2 gap-5 mt-6">

                {topics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex gap-3 items-start"
                  >

                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                      <Check size={15} />
                    </span>

                    <p className="text-slate-600">
                      {topic}
                    </p>

                  </div>
                ))}

              </div>

            </div>

            {/* ABOUT COURSE */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                About This Course
              </h2>

              <p className="mt-5 text-slate-600 leading-8">
                {course.description}
              </p>

              <p className="mt-4 text-slate-600 leading-8">
                This course is designed for learners at the{" "}
                {course.level.toLowerCase()} level who want to develop
                knowledge and practical skills in {course.category}.
              </p>

            </div>

            {/* CURRICULUM */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Course Curriculum
              </h2>

              <p className="mt-2 text-slate-500">
                {topics.length} learning modules
                {course.duration && ` • ${course.duration}`}
              </p>

              <div className="mt-6 space-y-3">

                {topics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 border border-slate-200 rounded-xl p-4 hover:bg-slate-50 transition"
                  >

                    <div className="flex items-center gap-4">

                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div>

                        <h3 className="font-semibold text-slate-800">
                          {topic}
                        </h3>

                        <p className="text-sm text-slate-500 mt-1">
                          Learning Module
                        </p>

                      </div>

                    </div>

                    <ChevronDown
                      size={20}
                      className="text-slate-400"
                    />

                  </div>
                ))}

              </div>

              <p className="text-xs text-slate-400 mt-4">
                Curriculum modules are demonstration content for this project.
              </p>

            </div>

            {/* INSTRUCTOR */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Your Instructor
              </h2>

              <div className="flex items-center gap-5 mt-6">

                <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                  <UserRound size={36} />
                </div>

                <div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {course.instructor}
                  </h3>

                  <p className="text-slate-500 mt-1">
                    {course.category} Instructor
                  </p>

                  <p className="text-sm text-indigo-600 mt-2">
                    LearnSphere Instructor
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ENROLLMENT CARD */}
          <div>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 sticky top-24">

              {/* IMAGE */}
              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
              ) : (
                <div className="w-full h-48 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <CategoryIcon
                    size={72}
                    className="text-white"
                  />
                </div>
              )}

              {/* PRICE */}
              <div className="mt-6">

                <span className="text-3xl font-extrabold text-slate-900">
                  {formattedPrice}
                </span>

              </div>

              {/* ENROLLMENT */}
              <Link
                to="/register"
                className="mt-6 block text-center w-full rounded-xl bg-indigo-600 text-white py-4 font-bold hover:bg-indigo-700 transition shadow-lg"
              >
                Enroll Now
              </Link>

              <Link
                to="/login"
                className="mt-3 block text-center w-full rounded-xl border border-slate-300 py-4 font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Already Have an Account? Login
              </Link>

              {/* COURSE FEATURES */}
              <div className="mt-6 border-t border-slate-200 pt-5">

                <h3 className="font-bold text-slate-900">
                  This course includes:
                </h3>

                <ul className="mt-4 space-y-3 text-sm text-slate-600">

                  <li className="flex items-center gap-3">
                    <Video size={18} className="text-indigo-600" />
                    Video learning materials
                  </li>

                  <li className="flex items-center gap-3">
                    <BookOpen size={18} className="text-indigo-600" />
                    {topics.length} course modules
                  </li>

                  {course.duration && (
                    <li className="flex items-center gap-3">
                      <Clock size={18} className="text-indigo-600" />
                      {course.duration} learning duration
                    </li>
                  )}

                  <li className="flex items-center gap-3">
                    <Smartphone size={18} className="text-indigo-600" />
                    Access on multiple devices
                  </li>

                  <li className="flex items-center gap-3">
                    <Award size={18} className="text-indigo-600" />
                    Certificate of completion
                  </li>

                </ul>

              </div>

              <p className="text-center text-xs text-slate-400 mt-5">
                Course information provided by LearnSphere
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default CourseDetails;