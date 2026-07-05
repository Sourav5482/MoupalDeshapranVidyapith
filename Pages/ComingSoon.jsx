import { Construction, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../public/logo.jpeg";
export default function ComingSoon() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-6">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/30 blur-[120px] rounded-full animate-pulse" />

        <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/20 blur-[150px] rounded-full animate-pulse" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1e3a8a15,transparent_60%)]" />

      </div>

      {/* Card */}

      <div className="relative z-10 w-full max-w-3xl">

        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-12 shadow-2xl text-center">

          {/* Logo */}

          <div className="w-24 h-24 mx-auto rounded-full bg-white flex items-center justify-center shadow-xl">

            <img
              src={logo}
              alt="School Logo"
              className="w-20 h-20 object-contain rounded-full"
            />

          </div>

          {/* Badge */}

          <div className="mt-8 inline-flex items-center gap-3 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-400/30">

            <Construction
              size={18}
              className="text-amber-400 animate-bounce"
            />

            <span className="text-amber-300 uppercase tracking-[4px] text-sm font-semibold">
              Under Development
            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-8 text-5xl lg:text-7xl font-black text-white leading-tight">

            Something
            <br />

            <span className="text-blue-400">
              Amazing
            </span>

            {" "}is Coming

          </h1>

          {/* Description */}

          <p className="mt-8 text-slate-300 text-lg leading-8 max-w-2xl mx-auto">

            We're working behind the scenes to create an exceptional
            experience for students, parents, and visitors.
            Please check back soon.

          </p>

          {/* Loader */}

          <div className="mt-12 flex justify-center gap-3">

            <span className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></span>

            <span
              className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></span>

            <span
              className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"
              style={{ animationDelay: "0.4s" }}
            ></span>

          </div>

          {/* Button */}

          <Link
            to="/"
            className="inline-flex items-center gap-3 mt-12 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >

            <ArrowLeft size={20} />

            Back to Home

          </Link>

        </div>

      </div>

    </section>
  );
}