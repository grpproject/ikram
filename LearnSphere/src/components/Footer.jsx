import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                L
              </div>

              <span className="text-2xl font-bold text-white">
                Learn<span className="text-indigo-400">Sphere</span>
              </span>
            </Link>

            <p className="text-slate-400 leading-7 max-w-sm">
              Empowering students to learn new skills, explore knowledge,
              and build a better future through quality online education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              <Link to="/" className="hover:text-indigo-400 transition">
                Home
              </Link>

              <Link to="/courses" className="hover:text-indigo-400 transition">
                Explore Courses
              </Link>

              <Link to="/dashboard" className="hover:text-indigo-400 transition">
                Student Dashboard
              </Link>

              <Link to="/register" className="hover:text-indigo-400 transition">
                Create Account
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Popular Categories
            </h3>

            <div className="flex flex-col gap-3 text-slate-400">
              <span>Web Development</span>
              <span>Data Analytics</span>
              <span>Programming</span>
              <span>Graphic Design</span>
              <span>Cybersecurity</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Contact Us
            </h3>

            <p className="text-slate-400 mb-3">
              Have questions about LearnSphere?
            </p>

            <p className="text-indigo-400">
              learnsphere@example.com
            </p>

            <div className="mt-6">
              <span className="inline-flex items-center gap-2 text-sm bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
                🎓 Online Learning Platform
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500 text-center">
            © 2026 LearnSphere. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made for learning. Built for the future.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;