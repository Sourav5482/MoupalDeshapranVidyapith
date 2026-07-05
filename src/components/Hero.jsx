import { useEffect, useState } from "react";
import { heroImages } from "./heroData";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const WHATSAPP_URL = "https://wa.me/7863925118";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto Change Image
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
      setProgress(0);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // Progress Bar
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1.7;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="relative h-screen overflow-hidden bg-slate-950">

      {/* Background Images */}

      {heroImages.map((item, index) => (
        <img
          key={index}
          src={item.image}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1800ms]
          ${
            current === index
              ? "opacity-100 scale-110"
              : "opacity-0 scale-100"
          }`}
        />
      ))}

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-black/20" />

      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center justify-between px-8">

        {/* LEFT */}

        <div className="max-w-xl text-white lg:mb-20 ">
            

          <span className="inline-block bg-white/10 backdrop-blur-lg px-5 py-2 rounded-full text-sm">
            ⭐ Since 1955
          </span>

          <h1 className="text-7xl font-black mt-8 leading-tight">
            Moupal
            <br />
            Deshapran 
            <br />
            Vidyapith
          </h1>

          <p className="mt-8 text-lg text-slate-200 leading-8">
            Building future leaders through excellence in
            education, discipline and innovation.
          </p>

          <div className="flex gap-5 mt-10">

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition"
            >
              Contact Us
            </a>

            <Link
              to="/gallery"
              className="border border-white px-8 py-4 rounded-full flex items-center gap-2 hover:bg-white hover:text-black transition"
            >
              Explore
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Stats */}

          {/* <div className="flex gap-12 mt-16">

            <div>
              <h2 className="text-4xl font-bold">1500+</h2>
              <p>Students</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">80+</h2>
              <p>Teachers</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">95%</h2>
              <p>Success</p>
            </div>

          </div> */}

        </div>

        {/* RIGHT IMAGE STACK */}

        <div className="hidden lg:flex flex-col gap-5">

          {heroImages.map((item, index) => (

            <div
              key={index}
              onClick={() => {
                setCurrent(index);
                setProgress(0);
              }}
              className={`cursor-pointer overflow-hidden rounded-3xl transition-all duration-500
              ${
                current === index
                  ? "w-56 h-36 border-4 border-white scale-105"
                  : "w-40 h-24 opacity-70 hover:opacity-100"
              }`}
            >

              <img
                src={item.image}
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />

            </div>

          ))}

        </div>

      </div>

      {/* Progress */}

      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="bg-amber-400 h-full transition-all"
        />

      </div>

    </section>
  );
}