import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const FACEBOOK_URL = "https://www.facebook.com/moupaldpvidyapith/";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-32">

      {/* CTA */}

      <div className="max-w-7xl mx-auto px-6">

        <div className="relative -translate-y-20 rounded-[32px] bg-gradient-to-r from-blue-700 to-indigo-700 p-12 shadow-2xl">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            <div>

              <p className="uppercase tracking-[4px] text-blue-100 text-sm">
               Never Miss a School Update
              </p>

              <h2 className="text-4xl font-bold mt-3">
                Shape Your Child's Future With Us
              </h2>

              <p className="mt-4 text-blue-100 max-w-xl">
                Stay informed about the latest school events, announcements, achievements, celebrations, and important notices by following our official Facebook page.
              </p>

            </div>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:scale-105 transition"
            >

              Follow Us on Facebook

              <ArrowRight size={20} />

            </a>

          </div>

        </div>

      </div>

      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 pb-10">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* School */}

          <div>

            <div className="flex items-center gap-4">

              <img
                src="/logo.jpeg"
                className="w-16 h-16 object-contain bg-white rounded-full p-2"
                alt=""
              />

              <div>

                <h2 className="text-xl font-bold">
                  Moupal Deshapran Vidyapith
                </h2>

                <p className="text-slate-400 text-sm">
                  Learn • Lead • Inspire
                </p>

              </div>

            </div>

            <p className="mt-6 text-slate-400 leading-8">
              Inspiring young minds through quality education,
              discipline and holistic development for a brighter future.
            </p>

            <div className="flex gap-4 mt-8">

            {[FaFacebookF, FaInstagram, FaYoutube].map((Icon, index) =>
              Icon === FaFacebookF ? (
                <a
                  key={index}
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <Icon size={18} />
                </a>
              ) : (
                <Link
                  key={index}
                  to="/coming-soon"
                  className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <Icon size={18} />
                </Link>
              )
            )}

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <div className="space-y-4 text-slate-400">

              <Link to="/" className="block hover:text-white">
                Home
              </Link>

              <Link to="/coming-soon" className="block hover:text-white">
                About
              </Link>

              <Link to="/gallery" className="block hover:text-white">
                Gallery
              </Link>

              <Link to="/coming-soon" className="block hover:text-white">
                Contact
              </Link>

            </div>

          </div>

          {/* Academics */}

          <div>

            <h3 className="text-lg font-semibold mb-6">
              Academics
            </h3>

            <div className="space-y-4 text-slate-400">

              <Link to="/coming-soon" className="block hover:text-white">
                Faculty
              </Link>

              <Link to="/coming-soon" className="block hover:text-white">
                Curriculum
              </Link>

              <Link to="/coming-soon" className="block hover:text-white">
                Admissions
              </Link>

              <Link to="/coming-soon" className="block hover:text-white">
                Student Life
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-lg font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-slate-400">

              <div className="flex gap-3">

                <Phone size={18} />

                <span>+91 9876543210</span>

              </div>

              <div className="flex gap-3">

                <Mail size={18} />

                <span>moupalDeshapran @gmail.com</span>

              </div>

              <div className="flex gap-3">

                <MapPin size={18} />

                <span>
                  Moupal, West Bengal, India
                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-slate-500">

          <p>
            © {new Date().getFullYear()} Moupal Deshapran Vidyapith. All Rights Reserved.
          </p>

          <p>
            Designed & Developed by <a href="https://www.instagram.com/sourav.das.debug/" target="_blank" rel="noreferrer" className="underline hover:bg-amber-200">
              Sourav Das
            </a>
          </p>

        </div>

      </div>

    </footer>
  );
}