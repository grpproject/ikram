import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("Popular");

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState(["All Categories"]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch courses and categories from Django backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesResponse, categoriesResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/courses/"),
          fetch("http://127.0.0.1:8000/api/categories/"),
        ]);

        if (!coursesResponse.ok || !categoriesResponse.ok) {
          throw new Error("Failed to fetch data");
        }

        const coursesData = await coursesResponse.json();
        const categoriesData = await categoriesResponse.json();

        setCourses(coursesData.courses || []);

        setCategories([
          "All Categories",
          ...(categoriesData.categories || []).map(
            (category) => category.name
          ),
        ]);
      } catch (err) {
        console.error("API Error:", err);
        setError(
          "Unable to load courses. Please make sure the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter courses
  const filteredCourses = useMemo(() => {
    let result = [...courses];

    // Search filter
    if (searchTerm.trim() !== "") {
      result = result.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All Categories") {
      result = result.filter(
        (course) => course.category === selectedCategory
      );
    }

    // Level filter
    if (selectedLevel !== "All Levels") {
      result = result.filter((course) => course.level === selectedLevel);
    }

    // Sorting
    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "Name: A to Z") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [courses, searchTerm, selectedCategory, selectedLevel, sortBy]);

  // Format price
  const formatPrice = (price) => {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });
  };

  // Get category emoji
  const getCategoryIcon = (category) => {
    const icons = {
      "Web Development": "💻",
      "Python Programming": "🐍",
      "Data Analytics": "📊",
      "Artificial Intelligence": "🤖",
      "UI/UX Design": "🎨",
      "Business & Management": "📈",
    };

    return icons[category] || "📚";
  };

  // Category background colors
  const getCategoryStyle = (category) => {
    const styles = {
      "Web Development": "from-blue-500 to-cyan-500",
      "Python Programming": "from-yellow-400 to-orange-500",
      "Data Analytics": "from-purple-500 to-indigo-500",
      "Artificial Intelligence": "from-pink-500 to-purple-600",
      "UI/UX Design": "from-orange-400 to-pink-500",
      "Business & Management": "from-green-500 to-emerald-600",
    };

    return styles[category] || "from-indigo-500 to-purple-600";
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>
          <h2 className="text-xl font-semibold text-gray-800">
            Loading Courses...
          </h2>
          <p className="text-gray-500 mt-2">
            Getting your learning experience ready
          </p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">⚠️</div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Something Went Wrong
          </h2>

          <p className="text-gray-600 mb-6">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
              ✨ Explore Your Learning Journey
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Discover Courses.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                Build Your Future.
              </span>
            </h1>

            <p className="text-indigo-100 text-lg md:text-xl max-w-2xl leading-relaxed mb-8">
              Explore professional courses designed to help you develop
              real-world skills, grow your career, and achieve your goals.
            </p>

            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-bold">{courses.length}+</p>
                <p className="text-indigo-200 text-sm mt-1">Available Courses</p>
              </div>

              <div>
                <p className="text-3xl font-bold">
                  {categories.length - 1}+
                </p>
                <p className="text-indigo-200 text-sm mt-1">Categories</p>
              </div>

              <div>
                <p className="text-3xl font-bold">100%</p>
                <p className="text-indigo-200 text-sm mt-1">
                  Learn at Your Pace
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        {/* Section heading */}
        <div className="mb-8">
          <p className="text-indigo-600 font-semibold mb-2">
            OUR COURSE LIBRARY
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore All Courses
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl">
            Find the right course for your interests and career goals.
          </p>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Courses
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  🔍
                </span>

                <input
                  type="text"
                  placeholder="Search courses, instructors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Level filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Level
              </label>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>All Levels</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Category filters */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Browse by Category
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RESULTS */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-bold text-gray-900">
              {filteredCourses.length}
            </span>{" "}
            courses
          </p>

          {(searchTerm ||
            selectedCategory !== "All Categories" ||
            selectedLevel !== "All Levels") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All Categories");
                setSelectedLevel("All Levels");
                setSortBy("Popular");
              }}
              className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
            >
              Clear Filters ✕
            </button>
          )}
        </div>

        {/* COURSE GRID */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Course Image */}
                <div className="relative h-52 overflow-hidden">
                  {course.thumbnail_url ? (
                    <img
                      src={course.thumbnail_url}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${getCategoryStyle(
                        course.category
                      )} flex items-center justify-center`}
                    >
                      <div className="text-center">
                        <span className="text-7xl">
                          {getCategoryIcon(course.category)}
                        </span>
                        <p className="text-white/90 font-semibold mt-3 text-lg">
                          {course.category}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Level Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-gray-800 rounded-lg text-xs font-semibold shadow-sm">
                      {course.level}
                    </span>
                  </div>

                  {/* Category badge */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold">
                      {course.category}
                    </span>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-5">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 leading-snug mb-3 line-clamp-2 group-hover:text-indigo-600 transition">
                    {course.title}
                  </h3>

                  {/* Instructor */}
                  <p className="text-sm text-gray-500 mb-4">
                    👨‍🏫 {course.instructor}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-5">
                    {course.description}
                  </p>

                  {/* Course information */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-5 flex-wrap">
                    {course.duration && (
                      <span className="flex items-center gap-1">
                        ⏱️ {course.duration}
                      </span>
                    )}

                    <span className="flex items-center gap-1">
                      📚 {course.level}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Course Price</p>

                      <p className="text-2xl font-bold text-gray-900">
                        {formatPrice(course.price)}
                      </p>
                    </div>

                    <Link
                      to={`/course-details/${course.id}`}
                      className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 transition shadow-sm"
                    >
                      View Course →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              No Courses Found
            </h3>

            <p className="text-gray-500 mb-6">
              We couldn't find any courses matching your search or filters.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All Categories");
                setSelectedLevel("All Levels");
                setSortBy("Popular");
              }}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>

          <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-8">
            Start your learning journey today and develop the skills you need
            for tomorrow.
          </p>

          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-indigo-700 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg"
          >
            Create Your Free Account →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Courses;