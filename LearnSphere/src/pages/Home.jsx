import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Laptop, ChartColumnIncreasing, Code2, ArrowRight, GraduationCap, Search, Palette, Smartphone, ShieldCheck, Flame, Clock, Target, Sparkles } from "lucide-react";

function AnimatedCounter({ end, suffix = "", duration = 2000 }) {
  const elementRef = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || started) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();

          const startTime = performance.now();
          const animate = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(end * easedProgress));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [end, duration, started]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

function Home() {
  const [bannerSlide, setBannerSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerSlide((current) => (current + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-50">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8">

          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-indigo-600"></span>

              <span className="text-sm font-semibold text-indigo-700">
                Learn Without Limits
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
              Unlock Your
              <span className="block text-indigo-600">
                Potential.
              </span>
              <span className="block">
                Learn Something
                <span className="text-violet-600"> New.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Explore high-quality online courses, develop valuable skills,
              and take the next step towards your personal and professional goals.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Explore Courses
                <span>→</span>
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
              >
                Get Started
              </Link>
            </div>

            {/* Benefits */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <span className="text-indigo-600">✓</span>
                Beginner Friendly
              </span>

              <span className="flex items-center gap-2">
                <span className="text-indigo-600">✓</span>
                Learn at Your Own Pace
              </span>

              <span className="flex items-center gap-2">
                <span className="text-indigo-600">✓</span>
                Flexible Learning
              </span>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">

            {/* Decorative Background */}
            <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-indigo-200/50 blur-3xl"></div>

            {/* Main Card */}
            <div className="relative rounded-3xl border border-white/70 bg-white p-6 shadow-2xl shadow-indigo-100/70">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Your Learning Journey
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Start Growing Today
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
                  <GraduationCap size={26} strokeWidth={1.8} />
                </div>
              </div>

              {/* Learning Cards */}
              <div className="mt-6 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl bg-indigo-50 p-4 transition hover:scale-[1.02]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-2xl text-white">
                    <Laptop size={26} strokeWidth={1.8} />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">
                      Web Development
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      Build websites from scratch
                    </p>
                  </div>

                  <span className="text-indigo-600">→</span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-violet-50 p-4 transition hover:scale-[1.02]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-600 text-2xl text-white">
                    <ChartColumnIncreasing size={26} strokeWidth={1.8} />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">
                      Data Analytics
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      Turn data into insights
                    </p>
                  </div>

                  <span className="text-violet-600">→</span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-emerald-50 p-4 transition hover:scale-[1.02]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600 text-2xl text-white">
                    <Code2 size={26} strokeWidth={1.8} />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">
                      Python Programming
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      Learn programming step by step
                    </p>
                  </div>

                  <span className="text-emerald-600">→</span>
                </div>

              </div>

              {/* Bottom Stats */}
              <div className="mt-6 grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-100 pt-5 text-center">

                <div>
                  <p className="text-2xl font-extrabold text-indigo-600">
                    20+
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Courses
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-violet-600">
                    6
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Categories
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-emerald-600">
                    24/7
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Access
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
            </section>

      {/* Statistics Section - Animated Counters */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-8">

          <div className="text-center">
            <h3 className="text-3xl font-extrabold text-indigo-600">
              <AnimatedCounter end={20} suffix="+" />
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-500">
              Available Courses
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-extrabold text-violet-600">
              <AnimatedCounter end={6} />
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-500">
              Learning Categories
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-extrabold text-emerald-600">
              <AnimatedCounter end={100} suffix="%" />
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-500">
              Flexible Learning
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-extrabold text-blue-600">
              <AnimatedCounter end={24} suffix="/7" />
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-500">
              Learning Access
            </p>
          </div>

        </div>
      </section>
      {/* Learning Categories Section */}
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Section Heading */}
    <div className="mb-14 text-center">
      <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
        Explore Subjects
      </span>

      <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        Explore Learning
        <span className="text-indigo-600"> Categories</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        Find the right subject and start developing new skills
        for your future.
      </p>
    </div>

    {/* Category Cards */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {/* Web Development */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl transition group-hover:scale-110">
            <Laptop size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            5 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          Web Development
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Learn to build modern websites using HTML, CSS, JavaScript and React.
        </p>

        <div className="mt-6 flex items-center font-semibold text-indigo-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

      {/* Data Analytics */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl transition group-hover:scale-110">
            <ChartColumnIncreasing size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
            4 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          Data Analytics
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Discover insights through Excel, SQL, Python and data visualization.
        </p>

        <div className="mt-6 flex items-center font-semibold text-violet-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

      {/* Programming */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-3xl transition group-hover:scale-110">
            <Code2 size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
            4 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          Programming
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Develop your coding skills with beginner-friendly programming courses.
        </p>

        <div className="mt-6 flex items-center font-semibold text-emerald-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

      {/* UI/UX & Design */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-pink-200 hover:shadow-xl hover:shadow-pink-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-3xl transition group-hover:scale-110">
            <Palette size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
            3 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          UI/UX & Design
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Create beautiful user experiences and learn modern design principles.
        </p>

        <div className="mt-6 flex items-center font-semibold text-pink-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

      {/* App Development */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition group-hover:scale-110">
            <Smartphone size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
            2 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          App Development
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Learn how to develop mobile applications for modern devices.
        </p>

        <div className="mt-6 flex items-center font-semibold text-orange-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

      {/* Cybersecurity */}
      <Link
        to="/courses"
        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl transition group-hover:scale-110">
            <ShieldCheck size={26} strokeWidth={1.8} />
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            2 Courses
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          Cybersecurity
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Understand digital security, online threats and protection methods.
        </p>

        <div className="mt-6 flex items-center font-semibold text-blue-600">
          Explore Courses
          <span className="ml-2 transition group-hover:translate-x-1">→</span>
        </div>
      </Link>

    </div>

    {/* View All Button */}
    <div className="mt-12 text-center">
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
      >
        View All Courses
        <span>→</span>
      </Link>
    </div>

  </div>
</section>

{/* Featured Courses Section */}
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Section Header */}
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

      <div>
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
          Handpicked For You
        </span>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Featured
          <span className="text-indigo-600"> Courses</span>
        </h2>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Discover our most popular courses and start learning
          skills that can help shape your future.
        </p>
      </div>

      <Link
        to="/courses"
        className="inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-800"
      >
        Explore All Courses
        <span>→</span>
      </Link>

    </div>

    {/* Courses Grid */}
    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

      {/* Course 1 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
            alt="Web development workspace"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white">
            Bestseller
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-indigo-600">
            Web Development
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            Complete Web Development Bootcamp
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Learn HTML, CSS, JavaScript and React from beginner to advanced.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By Alex Morgan
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.8</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(2,450)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 32 Hours</span>
            <span>Beginner</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹499
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹1,999
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

      {/* Course 2 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
            alt="Data analytics dashboard"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
            Popular
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-violet-600">
            Data Analytics
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            Data Analytics With Excel & Power BI
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Analyze data, build dashboards and develop practical business insights.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By Sarah Johnson
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.7</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(1,820)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 24 Hours</span>
            <span>Beginner</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹399
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹1,499
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

      {/* Course 3 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80"
            alt="Programming code on computer"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-white">
            Beginner Friendly
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-emerald-600">
            Programming
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            Python Programming Masterclass
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Master Python fundamentals, functions, loops and real-world projects.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By David Wilson
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.9</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(3,120)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 28 Hours</span>
            <span>Beginner</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹299
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹999
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

      {/* Course 4 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
            alt="Creative graphic design workspace"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-bold text-white">
            Creative Skills
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-pink-600">
            UI/UX Design
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            UI/UX Design Fundamentals
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Learn user research, wireframes, prototypes and interface design.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By Emily Carter
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.6</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(980)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 18 Hours</span>
            <span>Intermediate</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹449
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹1,799
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

      {/* Course 5 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
            alt="Mobile app development"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-white">
            New
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-orange-600">
            App Development
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            Mobile App Development With React Native
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Create cross-platform mobile applications using modern tools.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By Michael Brown
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.7</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(740)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 22 Hours</span>
            <span>Intermediate</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹599
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹2,499
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

      {/* Course 6 */}
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
            alt="Cybersecurity technology"
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white">
            Trending
          </span>
        </div>

        <div className="p-5">

          <p className="text-sm font-semibold text-blue-600">
            Cybersecurity
          </p>

          <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
            Introduction to Cybersecurity
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Explore cybersecurity concepts, network security and digital protection.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            By James Anderson
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold text-amber-500">4.8</span>
            <span className="text-amber-400">★★★★★</span>
            <span className="text-sm text-slate-400">(1,560)</span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
            <span><Clock size={16} strokeWidth={2} /> 16 Hours</span>
            <span>Beginner</span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="text-xl font-extrabold text-slate-900">
                ₹349
              </span>
              <span className="ml-2 text-sm text-slate-400 line-through">
                ₹1,299
              </span>
            </div>

            <Link
              to="/courses"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Course
            </Link>
          </div>

        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-14 text-center">
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
      >
        Browse All Courses
        <span>→</span>
      </Link>
    </div>

  </div>
</section>

{/* Trending Courses Section */}
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Header */}
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
          <Flame size={18} strokeWidth={2} /> Trending Now
        </span>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Learn What’s
          <span className="text-orange-500"> Trending</span>
        </h2>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Explore popular skills that learners are choosing
          to develop right now.
        </p>
      </div>

      <Link
        to="/courses"
        className="font-semibold text-indigo-600 transition hover:text-indigo-800"
      >
        View All Courses →
      </Link>

    </div>

    {/* Trending Course Cards */}
    <div className="grid gap-8 lg:grid-cols-3">

      {/* Course 1 */}
      <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
            alt="Artificial intelligence course"
            className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-lg">
            <Flame size={18} strokeWidth={2} /> Trending
          </div>
        </div>

        <div className="p-6">

          <div className="flex items-center justify-between">
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              Artificial Intelligence
            </span>

            <span className="text-sm text-slate-500">
              Beginner
            </span>
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            Artificial Intelligence for Beginners
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            Understand AI, machine learning and how modern
            intelligent technologies work.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

            <div>
              <p className="text-sm text-slate-500">
                Course Duration
              </p>
              <p className="mt-1 font-semibold text-slate-800">
                <Clock size={16} strokeWidth={2} /> 20 Hours
              </p>
            </div>

            <Link
              to="/courses"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore →
            </Link>

          </div>

        </div>
      </div>

      {/* Course 2 */}
      <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80"
            alt="Business and marketing course"
            className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-5 top-5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
            Most Popular
          </div>
        </div>

        <div className="p-6">

          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Business
            </span>

            <span className="text-sm text-slate-500">
              Intermediate
            </span>
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            Digital Marketing Masterclass
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            Learn marketing strategies, SEO, social media
            marketing and online business growth.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

            <div>
              <p className="text-sm text-slate-500">
                Course Duration
              </p>
              <p className="mt-1 font-semibold text-slate-800">
                <Clock size={16} strokeWidth={2} /> 15 Hours
              </p>
            </div>

            <Link
              to="/courses"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore →
            </Link>

          </div>

        </div>
      </div>

      {/* Course 3 */}
      <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
            alt="Financial analytics course"
            className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
            Highly Rated
          </div>
        </div>

        <div className="p-6">

          <div className="flex items-center justify-between">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              Finance
            </span>

            <span className="text-sm text-slate-500">
              Beginner
            </span>
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            Financial Analysis & Excel
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            Build financial models, analyze business data
            and master essential Excel techniques.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

            <div>
              <p className="text-sm text-slate-500">
                Course Duration
              </p>
              <p className="mt-1 font-semibold text-slate-800">
                <Clock size={16} strokeWidth={2} /> 12 Hours
              </p>
            </div>

            <Link
              to="/courses"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore →
            </Link>

          </div>

        </div>
      </div>

    </div>

  </div>
</section>

{/* Moving Explore Courses Carousel Banner */}
<section className="bg-white py-12 sm:py-16">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-indigo-200">
      <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${bannerSlide * 100}%)` }}>
        {/* Slide 1 */}
        <div className="min-w-full">
          <div className="relative flex min-h-[340px] items-center overflow-hidden bg-gradient-to-r from-indigo-700 via-violet-700 to-blue-700 px-8 py-12 text-white sm:min-h-[390px] sm:px-14 lg:px-20">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="absolute bottom-[-90px] left-1/3 h-64 w-64 rounded-full bg-fuchsia-300/20 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold"><Sparkles size={16}/> Start your learning journey</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">Explore Courses.<span className="block text-cyan-200">Unlock Your Potential.</span></h2>
              <p className="mt-4 max-w-xl text-indigo-100 sm:text-lg">Discover practical courses, learn new skills, and take the next step toward your goals.</p>
              <Link to="/courses" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-cyan-50">Explore All Courses <ArrowRight size={19}/></Link>
            </div>
            <div className="absolute right-8 hidden lg:flex items-center justify-center">
              <div className="animate-[bounce_4s_ease-in-out_infinite] rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md"><GraduationCap size={112} strokeWidth={1.4}/></div>
              <div className="absolute -left-12 top-2 rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur-md"><Laptop size={34}/></div>
              <div className="absolute -bottom-8 -right-4 rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur-md"><Code2 size={34}/></div>
            </div>
          </div>
        </div>
        {/* Slide 2 */}
        <div className="min-w-full">
          <div className="relative flex min-h-[340px] items-center overflow-hidden bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 px-8 py-12 text-white sm:min-h-[390px] sm:px-14 lg:px-20">
            <div className="absolute right-[-70px] top-[-70px] h-72 w-72 rounded-full bg-lime-300/20 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold"><ChartColumnIncreasing size={17}/> Build career-ready skills</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">Learn Skills That<span className="block text-lime-200">Move You Forward.</span></h2>
              <p className="mt-4 max-w-xl text-emerald-100 sm:text-lg">From technology to business, find learning paths designed to help you grow.</p>
              <Link to="/courses" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-700 shadow-lg transition hover:-translate-y-1 hover:bg-emerald-50">Find Your Course <ArrowRight size={19}/></Link>
            </div>
            <div className="absolute right-12 hidden lg:block"><div className="animate-[pulse_3s_ease-in-out_infinite] rounded-3xl bg-white/10 p-8 backdrop-blur-md"><ChartColumnIncreasing size={115}/></div></div>
          </div>
        </div>
        {/* Slide 3 */}
        <div className="min-w-full">
          <div className="relative flex min-h-[340px] items-center overflow-hidden bg-gradient-to-r from-fuchsia-700 via-purple-700 to-indigo-800 px-8 py-12 text-white sm:min-h-[390px] sm:px-14 lg:px-20">
            <div className="absolute bottom-[-90px] right-1/4 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold"><Clock size={16}/> Flexible learning, anytime</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">Your Future.<span className="block text-pink-200">Your Pace. Your Path.</span></h2>
              <p className="mt-4 max-w-xl text-purple-100 sm:text-lg">Learn whenever it fits your schedule and keep making progress toward your goals.</p>
              <Link to="/courses" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1 hover:bg-pink-50">Start Exploring <ArrowRight size={19}/></Link>
            </div>
            <div className="absolute right-12 hidden lg:block"><div className="animate-[bounce_5s_ease-in-out_infinite] rounded-3xl bg-white/10 p-8 backdrop-blur-md"><Target size={110}/></div></div>
          </div>
        </div>
      </div>
      {/* Carousel controls */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/15 px-3 py-2 backdrop-blur-sm">
        {[0, 1, 2].map((slide) => (
          <button key={slide} onClick={() => setBannerSlide(slide)} aria-label={`Go to banner ${slide + 1}`} className={`h-2.5 rounded-full transition-all duration-300 ${bannerSlide === slide ? "w-7 bg-white" : "w-2.5 bg-white/60 hover:bg-white"}`} />
        ))}
      </div>
      <button onClick={() => setBannerSlide((bannerSlide + 2) % 3)} aria-label="Previous banner" className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-md transition hover:bg-white/35 sm:left-5">‹</button>
      <button onClick={() => setBannerSlide((bannerSlide + 1) % 3)} aria-label="Next banner" className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-md transition hover:bg-white/35 sm:right-5">›</button>
    </div>
  </div>
</section>

{/* Why Choose LearnSphere Section */}
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* Left Content */}
      <div>
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
          The LearnSphere Advantage
        </span>

        <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Learning Made
          <span className="block text-indigo-600">
            Simple & Powerful
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
          We believe education should be accessible, flexible,
          and practical. LearnSphere helps you develop valuable
          skills through a simple and engaging learning experience.
        </p>

        <Link
          to="/courses"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
        >
          Start Learning Today
          <span>→</span>
        </Link>

      </div>

      {/* Right Feature Cards */}
      <div className="grid gap-5 sm:grid-cols-2">

        {/* Feature 1 */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            <Target size={26} strokeWidth={1.8} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Learn at Your Own Pace
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Study whenever you want and progress through
            courses at a pace that works for you.
          </p>

        </div>

        {/* Feature 2 */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
            🚀
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Career-Focused Skills
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Explore practical subjects designed to help
            you develop skills for the modern world.
          </p>

        </div>

        {/* Feature 3 */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
            📚
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Diverse Course Library
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Discover a wide range of subjects from programming
            and analytics to design and business.
          </p>

        </div>

        {/* Feature 4 */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl">
            💡
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Beginner Friendly
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Start from the fundamentals and build your
            knowledge step by step.
          </p>

        </div>

      </div>

    </div>

  </div>
</section>

{/* Learning Paths Section */}
<section className="bg-slate-50 py-20 sm:py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    {/* Header */}
    <div className="text-center">
      <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
        Structured Learning
      </span>
      <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        Your Journey to <span className="text-violet-600">Success</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Follow structured learning paths designed to help you develop skills step by step and achieve your goals.
      </p>
    </div>

    {/* Learning Path Cards */}
    <div className="mt-14 grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Web Development Path */}
      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="flex min-h-[245px] flex-col bg-gradient-to-br from-indigo-600 to-blue-500 p-8 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold backdrop-blur">Career Path</span>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><Laptop size={30} strokeWidth={1.8} /></div>
          </div>
          <h3 className="mt-6 text-2xl font-extrabold leading-tight">Become a Web Developer</h3>
          <p className="mt-3 leading-7 text-indigo-100">Start with the basics and build your way towards creating modern websites.</p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-semibold text-slate-800">Your Learning Journey</p>
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">01</div><div><p className="font-semibold text-slate-800">HTML & CSS Fundamentals</p><p className="text-sm text-slate-500">Build and style web pages</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">02</div><div><p className="font-semibold text-slate-800">JavaScript</p><p className="text-sm text-slate-500">Make websites interactive</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">03</div><div><p className="font-semibold text-slate-800">React Development</p><p className="text-sm text-slate-500">Build modern applications</p></div></div>
          </div>
          <div className="mt-auto border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between text-sm text-slate-500"><span>3 Courses</span><span>Beginner to Advanced</span></div>
            <Link to="/courses" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">Start Learning <ArrowRight size={18} /></Link>
          </div>
        </div>
      </div>

      {/* Data Analytics Path */}
      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="flex min-h-[245px] flex-col bg-gradient-to-br from-violet-600 to-purple-500 p-8 text-white">
          <div className="flex items-center justify-between"><span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold backdrop-blur">Career Path</span><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><ChartColumnIncreasing size={30} strokeWidth={1.8} /></div></div>
          <h3 className="mt-6 text-2xl font-extrabold leading-tight">Become a Data Analyst</h3>
          <p className="mt-3 leading-7 text-violet-100">Learn how to transform raw data into meaningful insights and business decisions.</p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-semibold text-slate-800">Your Learning Journey</p>
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">01</div><div><p className="font-semibold text-slate-800">Excel for Data Analysis</p><p className="text-sm text-slate-500">Organize and analyze data</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">02</div><div><p className="font-semibold text-slate-800">SQL Fundamentals</p><p className="text-sm text-slate-500">Query databases efficiently</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">03</div><div><p className="font-semibold text-slate-800">Power BI & Visualization</p><p className="text-sm text-slate-500">Create interactive dashboards</p></div></div>
          </div>
          <div className="mt-auto border-t border-slate-100 pt-5"><div className="flex items-center justify-between text-sm text-slate-500"><span>3 Courses</span><span>Beginner to Advanced</span></div><Link to="/courses" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700">Start Learning <ArrowRight size={18} /></Link></div>
        </div>
      </div>

      {/* Python Path */}
      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="flex min-h-[245px] flex-col bg-gradient-to-br from-emerald-600 to-teal-500 p-8 text-white">
          <div className="flex items-center justify-between"><span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold backdrop-blur">Skill Path</span><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><Code2 size={30} strokeWidth={1.8} /></div></div>
          <h3 className="mt-6 text-2xl font-extrabold leading-tight">Master Python Programming</h3>
          <p className="mt-3 leading-7 text-emerald-100">Learn programming fundamentals and develop practical coding skills.</p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-semibold text-slate-800">Your Learning Journey</p>
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">01</div><div><p className="font-semibold text-slate-800">Python Basics</p><p className="text-sm text-slate-500">Variables and data types</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">02</div><div><p className="font-semibold text-slate-800">Logic & Functions</p><p className="text-sm text-slate-500">Loops and problem solving</p></div></div>
            <div className="flex items-center gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">03</div><div><p className="font-semibold text-slate-800">Python Projects</p><p className="text-sm text-slate-500">Build practical applications</p></div></div>
          </div>
          <div className="mt-auto border-t border-slate-100 pt-5"><div className="flex items-center justify-between text-sm text-slate-500"><span>3 Courses</span><span>Beginner to Advanced</span></div><Link to="/courses" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700">Start Learning <ArrowRight size={18} /></Link></div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* How LearnSphere Works Section */}
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Section Header */}
    <div className="text-center">
      <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
        Simple Learning Experience
      </span>

      <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        How <span className="text-indigo-600">LearnSphere</span> Works
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        Your learning journey is simple. Follow these four steps
        to start building skills and achieving your goals.
      </p>
    </div>

    {/* Steps */}
    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

      {/* Step 1 */}
      <div className="group relative rounded-3xl border border-slate-200 bg-white p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-100 text-4xl transition group-hover:scale-110">
          <Search size={26} strokeWidth={1.8} />
        </div>

        <span className="mt-6 inline-block rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-600">
          STEP 01
        </span>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Discover Courses
        </h3>

        <p className="mt-3 leading-7 text-slate-600">
          Explore a wide variety of courses and find the subjects
          that match your interests and career goals.
        </p>

      </div>

      {/* Step 2 */}
      <div className="group relative rounded-3xl border border-slate-200 bg-white p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-100 text-4xl transition group-hover:scale-110">
          <Target size={26} strokeWidth={1.8} />
        </div>

        <span className="mt-6 inline-block rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-600">
          STEP 02
        </span>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Enroll & Begin
        </h3>

        <p className="mt-3 leading-7 text-slate-600">
          Choose your favorite course and start your learning
          journey with organized educational content.
        </p>

      </div>

      {/* Step 3 */}
      <div className="group relative rounded-3xl border border-slate-200 bg-white p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-100 text-4xl transition group-hover:scale-110">
          📚
        </div>

        <span className="mt-6 inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-600">
          STEP 03
        </span>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Learn at Your Pace
        </h3>

        <p className="mt-3 leading-7 text-slate-600">
          Study lessons, practice concepts, and learn whenever
          it fits your schedule.
        </p>

      </div>

      {/* Step 4 */}
      <div className="group relative rounded-3xl border border-slate-200 bg-white p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-100 text-4xl transition group-hover:scale-110">
          🚀
        </div>

        <span className="mt-6 inline-block rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-600">
          STEP 04
        </span>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Grow Your Skills
        </h3>

        <p className="mt-3 leading-7 text-slate-600">
          Track your progress, complete courses, and build
          knowledge for your future.
        </p>

      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-14 text-center">
      <Link
        to="/courses"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
      >
        Start Your Learning Journey
        <span>→</span>
      </Link>
    </div>

  </div>
</section>

{/* Meet Our Instructors Section */}
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Section Header */}
    <div className="text-center">
      <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
        Learn From Experts
      </span>

      <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        Meet Our
        <span className="text-indigo-600"> Instructors</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        Learn from passionate educators and experienced professionals
        who make complex topics easier to understand.
      </p>
    </div>

    {/* Instructor Cards */}
    <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {/* Instructor 1 */}
      <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative h-64 overflow-hidden bg-indigo-100">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
            alt="Demo instructor Alex Morgan"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900">
            Alex Morgan
          </h3>

          <p className="mt-2 font-medium text-indigo-600">
            Web Development
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Specializes in modern web technologies, React,
            and building interactive applications.
          </p>

          <div className="mt-5 flex justify-center gap-4 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <span><Laptop size={26} strokeWidth={1.8} /> Web Development</span>
          </div>
        </div>
      </div>

      {/* Instructor 2 */}
      <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative h-64 overflow-hidden bg-violet-100">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80"
            alt="Demo instructor Sarah Johnson"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900">
            Sarah Johnson
          </h3>

          <p className="mt-2 font-medium text-violet-600">
            Data Analytics
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Focuses on data visualization, Excel,
            SQL, and business intelligence.
          </p>

          <div className="mt-5 flex justify-center gap-4 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <span><ChartColumnIncreasing size={26} strokeWidth={1.8} /> Data Analytics</span>
          </div>
        </div>
      </div>

      {/* Instructor 3 */}
      <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative h-64 overflow-hidden bg-emerald-100">
          <img
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80"
            alt="Demo instructor David Wilson"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900">
            David Wilson
          </h3>

          <p className="mt-2 font-medium text-emerald-600">
            Programming
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Makes programming approachable through
            practical examples and projects.
          </p>

          <div className="mt-5 flex justify-center gap-4 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <span><Code2 size={26} strokeWidth={1.8} /> Programming</span>
          </div>
        </div>
      </div>

      {/* Instructor 4 */}
      <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="relative h-64 overflow-hidden bg-orange-100">
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
            alt="Demo instructor Emily Carter"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900">
            Emily Carter
          </h3>

          <p className="mt-2 font-medium text-orange-600">
            UI/UX Design
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Teaches design thinking, user experience,
            wireframes, and interface design.
          </p>

          <div className="mt-5 flex justify-center gap-4 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <span><Palette size={26} strokeWidth={1.8} /> UI/UX Design</span>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom Note */}
    <div className="mt-10 text-center">
      <p className="text-sm text-slate-400">
        Instructor profiles shown are demonstration content.
      </p>
    </div>

  </div>
</section>
{/* Student Testimonials Section */}
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6">

    {/* Section Heading */}
    <div className="mb-16 text-center">
      <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
        Student Experiences
      </span>

      <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        Learning That Makes
        <span className="text-indigo-600"> a Difference</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        Discover how learners are building new skills, gaining confidence,
        and moving closer to their career goals with LearnSphere.
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* Testimonial 1 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <div className="mb-5 flex gap-1 text-yellow-400">
          ⭐⭐⭐⭐⭐
        </div>

        <p className="leading-8 text-slate-600">
          "The courses are easy to understand and the practical examples
          helped me learn things I was struggling with before.
          I can learn at my own pace without feeling pressured."
        </p>

        <div className="mt-8 flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="Student"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <h3 className="font-semibold text-slate-900">
              Aisha Patel
            </h3>
            <p className="text-sm text-slate-500">
              Web Development Student
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <div className="mb-5 flex gap-1 text-yellow-400">
          ⭐⭐⭐⭐⭐
        </div>

        <p className="leading-8 text-slate-600">
          "LearnSphere gave me a structured way to learn Data Analytics.
          The lessons are organized properly, and I really like being
          able to revisit the content whenever I need."
        </p>

        <div className="mt-8 flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
            alt="Student"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <h3 className="font-semibold text-slate-900">
              Rahul Mehta
            </h3>
            <p className="text-sm text-slate-500">
              Data Analytics Student
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <div className="mb-5 flex gap-1 text-yellow-400">
          ⭐⭐⭐⭐⭐
        </div>

        <p className="leading-8 text-slate-600">
          "I started with absolutely no programming knowledge.
          The beginner-friendly courses helped me understand the basics
          and gradually build my confidence."
        </p>

        <div className="mt-8 flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80"
            alt="Student"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <h3 className="font-semibold text-slate-900">
              Priya Sharma
            </h3>
            <p className="text-sm text-slate-500">
              Python Programming Student
            </p>
          </div>
        </div>
      </div>

    </div>

    {/* Demo Notice */}
    <p className="mt-8 text-center text-xs text-slate-400">
      Sample testimonials displayed for project demonstration purposes.
    </p>

  </div>
</section>

{/* FAQ Section */}
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-4xl px-6">

    {/* Heading */}
    <div className="mb-14 text-center">
      <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
        Frequently Asked Questions
      </span>

      <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        Got Questions?
        <span className="text-indigo-600"> We've Got Answers.</span>
      </h2>

      <p className="mt-5 text-lg text-slate-600">
        Find answers to the most common questions about LearnSphere.
      </p>
    </div>

    {/* FAQ Items */}
    <div className="space-y-4">

      {/* FAQ 1 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          What is LearnSphere?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          LearnSphere is an online learning platform where students can
          explore courses, learn new skills, and improve their knowledge
          through structured learning content.
        </p>
      </details>

      {/* FAQ 2 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          How can I enroll in a course?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          Browse our courses, select the course you are interested in,
          and click the enroll button. You can create an account or
          log in to begin your learning journey.
        </p>
      </details>

      {/* FAQ 3 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          Are the courses suitable for beginners?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          Yes! Many courses are designed for beginners and start with
          fundamental concepts before moving to more advanced topics.
        </p>
      </details>

      {/* FAQ 4 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          Can I learn at my own pace?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          Absolutely! LearnSphere allows students to learn according
          to their own schedule and revisit learning materials whenever
          they need.
        </p>
      </details>

      {/* FAQ 5 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          Will I receive a certificate after completing a course?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          Certificate functionality can be provided for courses that
          students successfully complete, depending on the features
          available on the platform.
        </p>
      </details>

      {/* FAQ 6 */}
      <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
          How can I access my enrolled courses?
          <span className="text-2xl text-indigo-600 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-4 leading-7 text-slate-600">
          After logging into your account, you can visit your dashboard
          to view your enrolled courses and track your learning progress.
        </p>
      </details>

    </div>

    {/* Bottom CTA */}
    <div className="mt-12 text-center">
      <p className="text-slate-600">
        Still have questions?
      </p>

      <a
        href="mailto:support@learnsphere.com"
        className="mt-2 inline-block font-semibold text-indigo-600 hover:text-indigo-800"
      >
        Contact Our Support Team →
      </a>
    </div>

  </div>
</section>
{/* Final CTA Section */}
<section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 py-24">

  {/* Background Decorations */}
  <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>

  <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl"></div>

  {/* Content */}
  <div className="relative mx-auto max-w-7xl px-6">

    <div className="grid items-center gap-12 lg:grid-cols-2">

      {/* Left Content */}
      <div className="text-white">

        <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
          Your Future Starts Here
        </span>

        <h2 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          Start Learning.
          <br />
          Start Growing.
          <br />
          <span className="text-indigo-200">
            Start Today.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
          Take the first step toward your goals. Explore new skills,
          discover exciting opportunities, and build the future you want
          with LearnSphere.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">

          <Link
            to="/register"
            className="rounded-xl bg-white px-7 py-4 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            Create Your Free Account →
          </Link>

          <Link
            to="/courses"
            className="rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Explore Courses
          </Link>

        </div>

        {/* Trust Indicators */}
        <div className="mt-10 flex flex-wrap gap-6 text-sm text-indigo-100">

          <div className="flex items-center gap-2">
            <span>✓</span>
            Learn at your own pace
          </div>

          <div className="flex items-center gap-2">
            <span>✓</span>
            Beginner-friendly courses
          </div>

          <div className="flex items-center gap-2">
            <span>✓</span>
            Build real-world skills
          </div>

        </div>

      </div>

      {/* Right Visual */}
      <div className="relative mx-auto w-full max-w-lg">

        <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">

          {/* Top Card */}
          <div className="rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  Your Learning Journey
                </p>

                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Keep Moving Forward
                </h3>
              </div>

              <div className="rounded-xl bg-indigo-100 p-3 text-2xl">
                <Target size={26} strokeWidth={1.8} />
              </div>

            </div>

            {/* Progress */}
            <div className="mt-8">

              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-slate-700">
                  Learning Progress
                </span>

                <span className="font-semibold text-indigo-600">
                  75%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              </div>

            </div>

            {/* Learning Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="text-sm text-slate-500">
                  Courses Completed
                </p>

                <h4 className="mt-2 text-2xl font-bold text-indigo-700">
                  12
                </h4>
              </div>

              <div className="rounded-xl bg-purple-50 p-4">
                <p className="text-sm text-slate-500">
                  Learning Hours
                </p>

                <h4 className="mt-2 text-2xl font-bold text-purple-700">
                  48+
                </h4>
              </div>

            </div>

          </div>

          {/* Floating Card */}
          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/20 bg-white/15 p-4 text-white">

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-2xl">
              🚀
            </div>

            <div>
              <h4 className="font-semibold">
                Your Next Achievement
              </h4>

              <p className="mt-1 text-sm text-indigo-100">
                Unlock your potential with new skills
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

    </div>
  );
}

export default Home;

