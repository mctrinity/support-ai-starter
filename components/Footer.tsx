import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-t from-gray-100 to-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-sm">
        {/* Left section */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold text-gray-800">
            AI Customer Service
          </h2>
          <p className="text-gray-500 mt-1">
            Automating customer support with OpenAI & Next.js.
          </p>
        </div>

        {/* Center links */}
        <nav className="flex space-x-6">
          <a
            href="/"
            className="hover:text-blue-600 transition-colors"
          >
            Home
          </a>
          <a
            href="#demo"
            className="hover:text-blue-600 transition-colors"
          >
            Demo
          </a>
          <a
            href="https://scidyllics.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            Portfolio
          </a>
        </nav>

        {/* Right icons */}
        <div className="flex space-x-4">
          <a
            href="https://github.com/mctrinity"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/mary-ann-dizon-ba336436/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:mdizon@scidyllics.com"
            className="hover:text-blue-600 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-400 border-t border-gray-200 py-4">
        © {new Date().getFullYear()} Maki Dizon — Built with ❤️ using Next.js & OpenAI
      </div>
    </footer>
  );
}
