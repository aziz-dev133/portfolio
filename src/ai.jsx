import {
  // Github,
  // Linkedin,
  Mail,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full mt-20 border-t border-slate-800 bg-slate-950">
      <div className="w-[90%] max-w-7xl mx-auto py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* About */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl text-cyan-300 font-caveat">
              Aziz Bayani
            </h2>

            <p className="text-sm leading-7 text-slate-400 max-w-sm">
              Front-End Developer passionate about creating modern,
              responsive, and user-friendly digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4 md:items-center">
            <h3 className="text-lg text-white font-outfit">
              Quick Links
            </h3>

            <nav className="flex flex-col gap-2 text-sm">
              <a
                href="#hero"
                className="text-slate-400 hover:text-cyan-300 transition-colors"
              >
                Home
              </a>

              <a
                href="#about"
                className="text-slate-400 hover:text-cyan-300 transition-colors"
              >
                About
              </a>

              <a
                href="#project"
                className="text-slate-400 hover:text-cyan-300 transition-colors"
              >
                Projects
              </a>

              <a
                href="#experience"
                className="text-slate-400 hover:text-cyan-300 transition-colors"
              >
                Experience
              </a>

              <a
                href="#contact"
                className="text-slate-400 hover:text-cyan-300 transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 md:items-end">
            <h3 className="text-lg text-white font-outfit">
              Let's Connect
            </h3>

            <p className="text-sm text-slate-400">
              Have a project in mind? Let's work together.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">

              {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  w-10 h-10
                  rounded-full
                  bg-slate-900
                  border border-slate-800
                  flex items-center justify-center
                  text-slate-400
                  hover:text-cyan-300
                  hover:border-cyan-500/50
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >
                <Github size={19} />
              </a> */}

              {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  w-10 h-10
                  rounded-full
                  bg-slate-900
                  border border-slate-800
                  flex items-center justify-center
                  text-slate-400
                  hover:text-cyan-300
                  hover:border-cyan-500/50
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >
                <Linkedin size={19} />
              </a> */}

              <a
                href="mailto:azizbayani65@gmail.com"
                aria-label="Email"
                className="
                  w-10 h-10
                  rounded-full
                  bg-slate-900
                  border border-slate-800
                  flex items-center justify-center
                  text-slate-400
                  hover:text-cyan-300
                  hover:border-cyan-500/50
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >
                <Mail size={19} />
              </a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-slate-800 my-10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-xs sm:text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} Aziz Bayani. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="text-xs sm:text-sm text-slate-500">
              Designed & Built with ❤️
            </span>

            {/* Back To Top */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="
                w-10 h-10
                rounded-full
                bg-slate-900
                border border-slate-800
                flex items-center justify-center
                text-cyan-300
                hover:bg-cyan-500
                hover:text-slate-950
                hover:-translate-y-1
                transition-all duration-300
              "
            >
              <ArrowUp size={18} />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;