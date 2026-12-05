import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  Plus,
  Search,
  Bell,
  Settings,
  Menu,
  X,
  TrendingUp,
  Clock,
  CircleCheck,
  Eye,
  Pencil,
  Trash2,
  ChevronRight,
  FolderOpen,
} from "lucide-react";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [coursesResponse, categoriesResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/courses/"),
          fetch("http://127.0.0.1:8000/api/categories/"),
        ]);

        const coursesData = await coursesResponse.json();
        const categoriesData = await categoriesResponse.json();

        setCourses(coursesData.courses || []);
        setCategories(categoriesData.categories || []);
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    {
      title: "Available Courses",
      value: courses.length,
      icon: BookOpen,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Categories",
      value: categories.length,
      icon: FolderOpen,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Published Courses Available",
      value: courses.filter((course) => course.is_published).length,
      icon: CircleCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Course Levels",
      value: new Set(courses.map((course) => course.level)).size,
      icon: GraduationCap,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full flex flex-col">

          {/* Logo */}
          <div className="px-6 py-6 border-b border-slate-100 flex items-center justify-between">

            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                L
              </div>

              <span className="text-xl font-bold text-slate-900">
                Learn<span className="text-indigo-600">Sphere</span>
              </span>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-500"
            >
              <X size={22} />
            </button>

          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6">

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 mb-4">
              Main Menu
            </p>

            <div className="space-y-2">

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-50 text-indigo-700 font-semibold">
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </div>

              <Link
                to="/courses"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              >
                <BookOpen size={20} />
                <span>Courses</span>
              </Link>

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 cursor-not-allowed">
                <Users size={20} />
                <span>Students</span>
                <span className="ml-auto text-xs bg-slate-100 px-2 py-1 rounded-md">
                  Soon
                </span>
              </div>

            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 mt-8 mb-4">
              General
            </p>

            <div className="space-y-2">

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 cursor-not-allowed">
                <Settings size={20} />
                <span>Settings</span>
                <span className="ml-auto text-xs bg-slate-100 px-2 py-1 rounded-md">
                  Soon
                </span>
              </div>

            </div>

          </nav>

          {/* Bottom Sidebar */}
          <div className="p-4 border-t border-slate-100">

            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            >
              <Eye size={20} />
              <span>View Website</span>
            </Link>

          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0">

        {/* TOPBAR */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 lg:px-10 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm text-slate-500">
                Student Portal
              </p>

              <h1 className="text-xl font-bold text-slate-900">
                Dashboard
              </h1>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <button className="relative p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50">
              <Bell size={20} />

              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">

              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">
                  Student
                </p>

                <p className="text-xs text-slate-500">
                  Learner
                </p>
              </div>

            </div>

          </div>

        </header>

        {/* PAGE CONTENT */}
        <div className="p-6 lg:p-10 max-w-7xl mx-auto">

          {/* Welcome */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Welcome to LearnSphere
              </h2>

              <p className="text-slate-500 mt-2">
                Here's what's happening with your learning platform.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              <Plus size={20} />
              Explore Courses
            </Link>

          </div>

          {/* STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-slate-500 font-medium">
                        {stat.title}
                      </p>

                      <h3 className="text-3xl font-bold text-slate-900 mt-2">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <Icon size={24} />
                    </div>

                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-4">
                    <TrendingUp size={14} />
                    <span>Live database data</span>
                  </div>

                </div>
              );
            })}

          </div>

          {/* COURSES TABLE */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

            {/* Table Header */}
            <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Explore Available Courses
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Discover courses available on LearnSphere.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full md:w-72">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px]">

                <thead className="bg-slate-50">

                  <tr className="text-left text-xs uppercase tracking-wider text-slate-500">

                    <th className="px-6 py-4 font-semibold">
                      Course
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Category
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Instructor
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Price
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Level
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 font-semibold text-right">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {loading ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>

                          <p className="text-slate-500">
                            Loading courses...
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : filteredCourses.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-16 text-center">

                        <BookOpen
                          size={40}
                          className="mx-auto text-slate-300 mb-3"
                        />

                        <p className="font-semibold text-slate-700">
                          No courses found
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                          Try searching with a different course name.
                        </p>

                      </td>
                    </tr>
                  ) : (
                    filteredCourses.map((course) => (
                      <tr
                        key={course.id}
                        className="hover:bg-slate-50 transition"
                      >

                        {/* Course */}
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-indigo-100 flex items-center justify-center flex-shrink-0">

                              {course.thumbnail_url ? (
                                <img
                                  src={course.thumbnail_url}
                                  alt={course.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <BookOpen
                                  size={22}
                                  className="text-indigo-600"
                                />
                              )}

                            </div>

                            <div>
                              <p className="font-semibold text-slate-900 max-w-xs">
                                {course.title}
                              </p>

                              <p className="text-xs text-slate-400 mt-1">
                                Course ID: {course.id}
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* Category */}
                        <td className="px-6 py-4">
                          <span className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                            {course.category}
                          </span>
                        </td>

                        {/* Instructor */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {course.instructor}
                        </td>

                        {/* Price */}
                        <td className="px-6 py-4 font-semibold text-slate-900">
                          ₹{Number(course.price).toLocaleString("en-IN")}
                        </td>

                        {/* Level */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-600">
                            {course.level}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                            <CircleCheck size={14} />
                            Published
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">

                          <div className="flex justify-end gap-2">

                            <Link
                              to={`/course-details/${course.id}`}
                              title="View Course"
                              className="p-2 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition"
                            >
                              <Eye size={18} />
                            </Link>

                            <button
                              title="Edit Course"
                              disabled
                              className="p-2 rounded-lg text-slate-300 cursor-not-allowed"
                            >
                              <Pencil size={18} />
                            </button>

                            <button
                              title="Delete Course"
                              disabled
                              className="p-2 rounded-lg text-slate-300 cursor-not-allowed"
                            >
                              <Trash2 size={18} />
                            </button>

                          </div>

                        </td>

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">

              <p className="text-sm text-slate-500">
                Showing {filteredCourses.length} of {courses.length} courses
              </p>

              <Link
                to="/courses"
                className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View Website
                <ChevronRight size={16} />
              </Link>

            </div>

          </div>

          {/* CATEGORY SECTION */}
          <div className="mt-8">

            <div className="mb-5">
              <h3 className="text-xl font-bold text-slate-900">
                Course Categories
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Categories available in your database.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-sm transition"
                >

                  <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                    <FolderOpen size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-800">
                      {category.name}
                    </h4>

                    <p className="text-xs text-slate-400 mt-1">
                      Category ID: {category.id}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;