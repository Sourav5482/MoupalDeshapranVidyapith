import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

const WHATSAPP_URL = "https://wa.me/7863925118";
// const [openSubmenu, setOpenSubmenu] = useState(null);
const navLinks = [
  {
    title: "About",
    submenu: [
      "Our School",
      "Principal's Message",
      "Vision & Mission",
      "History",
    ],
  },
  {
    title: "Academics",
    submenu: ["Departments", "Faculty", "Curriculum", "Examinations"],
  },
  {
    title: "Campus",
    submenu: ["Library", "Labs", "Sports", "Transport"],
  },
  {
    title: "Student Life",
    submenu: ["Events", "Clubs", "Achievements", "Gallery"],
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}

      <div className="bg-slate-900 text-white text-sm hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">
          <div className="flex gap-8">
            <span>📞 +99 9876543210</span>
            <span>✉ moupaldeshapran@gmail.com</span>
          </div>

          <div>Excellence • Discipline • Success</div>
        </div>
      </div>

      {/* Navbar */}

      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scroll ? "bg-white shadow-lg" : "bg-white/90 backdrop-blur-lg"
        }`}
      >
        <div className="max-w-[99%] mx-auto px-0">
          <div className="h-20 flex items-center justify-between">
            {/* Logo */}

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center bg-white">
                <img
                  src="/logo.jpeg"
                  alt="School Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col leading-tight mr-2">
                <h1 className="font-bold text-xl text-slate-900">
                  Moupal Deshapran Vidyapith
                </h1>

                <p className="text-xs text-slate-500">Learn • Lead • Inspire</p>
              </div>
            </div>

            {/* Desktop */}

            <div className="hidden lg:flex items-center gap-8">
              <Link to="/" className="font-medium hover:text-blue-600">
                Home
              </Link>

              {navLinks.map((item) => (
                <div key={item.title} className="relative group">
                  <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                    {item.title}

                    <ChevronDown
                      size={17}
                      className="group-hover:rotate-180 transition"
                    />
                  </button>

                  <div className="absolute left-0 top-full invisible opacity-0 group-hover:visible group-hover:opacity-100 transition duration-300 bg-white shadow-xl rounded-xl w-60 overflow-hidden">
                    {item.submenu.map((sub) => (
                      <Link
                        to="/coming-soon"
                        key={sub}
                        className="block px-5 py-3 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <Link to="/coming-soon" className="font-medium hover:text-blue-600">
                Admissions
              </Link>

              {/* <Link href="#" className="font-medium hover:text-blue-600">
                Gallery
              </Link> */}
              <Link to="/gallery" className="font-medium hover:text-blue-600">
                Gallery
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-blue-600"
              >
                Contact
              </a>
            </div>

            {/* Right */}

            <div className="hidden lg:flex items-center gap-4">
              <button className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <Search size={20} />
              </button>

              <button className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <User size={20} />
              </button>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full font-semibold transition"
              >
                Contact Us 
              </a>
            </div>

            {/* Mobile */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden"
            >
              {menuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}

      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <button onClick={() => setMenuOpen(false)} className="mb-8">
            <X size={30} />
          </button>

          <div className="space-y-5">
            <Link to="/" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/coming-soon" className="block text-lg" onClick={() => setMenuOpen(false)}>
              About
            </Link>

            <Link to="/coming-soon" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Academics
            </Link>

            <Link to="/coming-soon" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Admissions
            </Link>

            <Link to="/coming-soon" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Campus
            </Link>

            <Link to="/coming-soon" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Student Life
            </Link>

            <Link to="/gallery" className="block text-lg" onClick={() => setMenuOpen(false)}>
              Gallery
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="block text-lg"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>

            
          </div>
        </div>
      </div>
    </>
  );
}
