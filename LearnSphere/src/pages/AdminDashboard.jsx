
import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api";

function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [newCourse, setNewCourse] = useState({
    title: "",
    instructor: "",
    description: "",
    category_id: "",
    price: "",
    duration: "",
    level: "Beginner",
    thumbnail_url: "",
  });

  const loadData = async () => {
    try {
      const [courseRes, categoryRes] = await Promise.all([
        fetch(`${API}/admin/courses/`),
        fetch(`${API}/categories/`),
      ]);

      const courseData = await courseRes.json();
      const categoryData = await categoryRes.json();

      if (!courseRes.ok || !categoryRes.ok) {
        throw new Error("Unable to load admin data.");
      }

      setCourses(courseData.courses || []);
      setCategories(categoryData.categories || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setNewCourse({
      ...newCourse,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/courses/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...newCourse,
          price: Number(newCourse.price),
          category_id: Number(newCourse.category_id),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add course.");
      }

      setMessage("Course added successfully!");
      setNewCourse({
        title: "",
        instructor: "",
        description: "",
        category_id: "",
        price: "",
        duration: "",
        level: "Beginner",
        thumbnail_url: "",
      });

      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/courses/${id}/delete/`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete course.");
      }

      setMessage("Course deleted successfully!");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredCourses = courses.filter((course) =>
    [course.title, course.instructor, course.category]
      .some((value) =>
        (value || "").toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 mt-2">
            Manage courses and monitor your learning platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Courses</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {courses.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Students</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              120
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Platform Status</p>
            <h2 className="text-3xl font-bold text-purple-600 mt-2">
              Active
            </h2>
          </div>
        </div>

        {message && (
          <div className="bg-white p-4 rounded-lg mb-6 text-blue-700">
            {message}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold mb-5">
            Add New Course
          </h2>

          <form onSubmit={handleAddCourse}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                required
                name="title"
                placeholder="Course Title"
                value={newCourse.title}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              />

              <input
                required
                name="instructor"
                placeholder="Instructor Name"
                value={newCourse.instructor}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              />

              <select
                required
                name="category_id"
                value={newCourse.category_id}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              >
                <option value="">Select Course Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <input
                required
                type="number"
                min="0"
                step="0.01"
                name="price"
                placeholder="Course Price (₹)"
                value={newCourse.price}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              />

              <input
                name="duration"
                placeholder="Duration (e.g. 40 Hours)"
                value={newCourse.duration}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              />

              <select
                name="level"
                value={newCourse.level}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>

              <input
                name="thumbnail_url"
                placeholder="Course Image URL (optional)"
                value={newCourse.thumbnail_url}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 md:col-span-2"
              />

              <textarea
                required
                name="description"
                placeholder="Course Description"
                value={newCourse.description}
                onChange={handleChange}
                rows="3"
                className="border border-gray-300 rounded-lg p-3 md:col-span-2"
              />

            </div>

            <button
              type="submit"
              className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              + Add Course
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold mb-5">
            Manage Courses
          </h2>

          <input
            placeholder="Search courses, instructors, or categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-5 border border-gray-300 rounded-lg p-3"
          />

          {loading ? (
            <p>Loading courses...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="p-3">Course Name</th>
                    <th className="p-3">Instructor</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="border-b">
                      <td className="p-3 font-medium">{course.title}</td>
                      <td className="p-3">{course.instructor}</td>
                      <td className="p-3">{course.category}</td>
                      <td className="p-3">₹{course.price}</td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredCourses.length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-4 text-center text-gray-500">
                        No courses found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
