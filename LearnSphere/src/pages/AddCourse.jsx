import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Save,
  Image,
  UserRound,
  Clock,
  IndianRupee,
  Layers,
  FileText,
  GraduationCap,
  CircleCheck,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function AddCourse() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructor: "",
    category_id: "",
    price: "",
    thumbnail_url: "",
    duration: "",
    level: "Beginner",
    is_published: true,
  });

  // Fetch categories from Django
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/categories/"
        );

        if (!response.ok) {
          throw new Error("Failed to load categories");
        }

        const data = await response.json();
        setCategories(data.categories || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load categories. Please check your backend.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit course
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.category_id) {
      setError("Please select a course category.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/courses/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create course.");
      }

      setSuccess("Course created successfully!");

      // Redirect to dashboard after successful creation
      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // Reusable input style
  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">

        <div className="max-w-5xl mx-auto px-6 py-5">

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          <div className="mt-5 flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <BookOpen size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Add New Course
              </h1>

              <p className="text-slate-500 text-sm mt-1">
                Add a new course to your LearnSphere platform.
              </p>
            </div>

          </div>

        </div>

      </header>

      {/* FORM */}
      <main className="max-w-5xl mx-auto px-6 py-10">

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
        >

          {/* COURSE INFORMATION */}
          <div className="p-6 md:p-8 border-b border-slate-200">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <FileText size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Course Information
                </h2>

                <p className="text-sm text-slate-500">
                  Basic information about your course.
                </p>
              </div>

            </div>

            {/* Course Title */}
            <div className="mb-6">

              <label className={labelStyle}>
                Course Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Complete Python Programming Course"
                className={inputStyle}
                required
              />

            </div>

            {/* Description */}
            <div className="mb-6">

              <label className={labelStyle}>
                Course Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what students will learn in this course..."
                rows="5"
                className={`${inputStyle} resize-y`}
                required
              />

              <p className="text-xs text-slate-400 mt-2">
                Write a clear description of the course.
              </p>

            </div>

            {/* Instructor */}
            <div className="mb-6">

              <label className={labelStyle}>
                Instructor Name *
              </label>

              <div className="relative">

                <UserRound
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="instructor"
                  value={formData.instructor}
                  onChange={handleChange}
                  placeholder="Instructor's full name"
                  className={`${inputStyle} pl-10`}
                  required
                />

              </div>

            </div>

            {/* Category */}
            <div>

              <label className={labelStyle}>
                Course Category *
              </label>

              <div className="relative">

                <Layers
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  className={`${inputStyle} pl-10`}
                  required
                  disabled={loadingCategories}
                >

                  <option value="">
                    {loadingCategories
                      ? "Loading categories..."
                      : "Select a category"}
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </div>

          {/* COURSE DETAILS */}
          <div className="p-6 md:p-8 border-b border-slate-200">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <GraduationCap size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Course Details
                </h2>

                <p className="text-sm text-slate-500">
                  Pricing, duration and difficulty level.
                </p>
              </div>

            </div>

            <div className="grid md:grid-cols-3 gap-6">

              {/* Price */}
              <div>

                <label className={labelStyle}>
                  Course Price (₹) *
                </label>

                <div className="relative">

                  <IndianRupee
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="4999"
                    min="0"
                    step="0.01"
                    className={`${inputStyle} pl-10`}
                    required
                  />

                </div>

              </div>

              {/* Duration */}
              <div>

                <label className={labelStyle}>
                  Course Duration
                </label>

                <div className="relative">

                  <Clock
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. 40 Hours"
                    className={`${inputStyle} pl-10`}
                  />

                </div>

              </div>

              {/* Level */}
              <div>

                <label className={labelStyle}>
                  Difficulty Level *
                </label>

                <div className="relative">

                  <GraduationCap
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className={`${inputStyle} pl-10`}
                    required
                  >

                    <option value="Beginner">
                      Beginner
                    </option>

                    <option value="Intermediate">
                      Intermediate
                    </option>

                    <option value="Advanced">
                      Advanced
                    </option>

                  </select>

                </div>

              </div>

            </div>

          </div>

          {/* IMAGE */}
          <div className="p-6 md:p-8 border-b border-slate-200">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <Image size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Course Thumbnail
                </h2>

                <p className="text-sm text-slate-500">
                  Add an image URL for your course.
                </p>
              </div>

            </div>

            <label className={labelStyle}>
              Thumbnail Image URL
            </label>

            <input
              type="url"
              name="thumbnail_url"
              value={formData.thumbnail_url}
              onChange={handleChange}
              placeholder="https://example.com/course-image.jpg"
              className={inputStyle}
            />

            {/* Preview */}
            {formData.thumbnail_url && (
              <div className="mt-5">

                <p className="text-sm font-medium text-slate-600 mb-3">
                  Image Preview
                </p>

                <img
                  src={formData.thumbnail_url}
                  alt="Course thumbnail preview"
                  className="w-full max-w-sm h-48 object-cover rounded-xl border border-slate-200"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />

              </div>
            )}

          </div>

          {/* PUBLISH */}
          <div className="p-6 md:p-8">

            <label className="flex items-start gap-3 cursor-pointer">

              <input
                type="checkbox"
                name="is_published"
                checked={formData.is_published}
                onChange={handleChange}
                className="mt-1 w-5 h-5 accent-indigo-600"
              />

              <div>

                <p className="font-semibold text-slate-800">
                  Publish Course
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  Published courses will be visible on the Explore Courses page.
                </p>

              </div>

            </label>

          </div>

          {/* ALERTS */}
          {(error || success) && (
            <div className="px-6 md:px-8 pb-6">

              {error && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">

                  <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />

                  <p className="text-sm">
                    {error}
                  </p>

                </div>
              )}

              {success && (
                <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">

                  <CircleCheck size={20} className="flex-shrink-0 mt-0.5" />

                  <p className="text-sm">
                    {success}
                  </p>

                </div>
              )}

            </div>
          )}

          {/* BUTTONS */}
          <div className="bg-slate-50 border-t border-slate-200 px-6 md:px-8 py-5 flex flex-col-reverse sm:flex-row justify-end gap-3">

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-white transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving || loadingCategories}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition shadow-lg shadow-indigo-200"
            >

              {saving ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Saving Course...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Course
                </>
              )}

            </button>

          </div>

        </form>

      </main>

    </div>
  );
}

export default AddCourse;