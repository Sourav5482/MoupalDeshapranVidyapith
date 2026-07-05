import { useState } from "react";
import { ArrowRight, Quote } from "lucide-react";

export default function PrincipalSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="relative py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* Background Decoration */}

      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

      <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-amber-100 blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-blue-600 font-semibold">
            Principal's Desk
          </p>

          <h2 className="text-5xl font-bold text-slate-900 mt-4">
            A Message From Our Principal
          </h2>

          <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>

        </div>

        <div className="grid lg:grid-cols-5 gap-14 items-center">

          {/* LEFT */}

          <div className="lg:col-span-2 flex justify-center">

            <div className="relative">

              {/* Gold Border */}

              <div className="absolute inset-0 rounded-[35px] border-4 border-amber-400 rotate-3"></div>

              {/* Image */}

              <div className="relative rounded-[35px] overflow-hidden shadow-2xl w-[350px]">

                <img
                  src="/principal.jpg"
                  alt="Principal"
                  className="w-full h-[480px] object-cover"
                />

              </div>

              {/* Badge */}

              <div className="absolute -bottom-6 left-1/3 -translate-x-1/2 bg-white rounded-full px-5 py-2 shadow-xl ">

                <p className="font-semibold text-slate-800 ">
                  ⭐ 25+ Years of Educational Excellence
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="lg:col-span-3">

            <div className="relative bg-white rounded-[40px] shadow-2xl p-10 lg:p-14">

              {/* Huge Quote */}

              <Quote
                size={110}
                className="absolute top-6 right-8 text-blue-100"
              />

              <span className="text-blue-600 font-semibold tracking-widest uppercase">

                Dear Students & Parents,

              </span>

              <h3 className="text-4xl font-bold text-slate-900 mt-4">

                Welcome to
                <span className="text-blue-700">
                  {" "}
                  Moupal Deshapran Vidyapith
                </span>

              </h3>

              <p className="mt-8 text-slate-600 leading-9 text-lg">

                Education is more than acquiring knowledge;
                it is about developing character, confidence,
                curiosity, and compassion. At our school, we
                strive to provide an environment where every
                child feels inspired to learn, grow, and become
                a responsible citizen.

                {expanded && (
                  <>
                    <br />
                    <br />

                    Our dedicated teachers, supportive parents,
                    and enthusiastic students together create a
                    community that values excellence,
                    innovation, discipline, and respect. Every
                    classroom is a place where dreams are
                    nurtured, talents are discovered, and
                    futures are built.

                    <br />
                    <br />

                    We warmly welcome you to become a part of
                    our educational journey and experience a
                    campus where learning goes beyond books and
                    every student is encouraged to reach their
                    highest potential.
                  </>
                )}

              </p>

              {/* Button */}

              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-8 flex items-center gap-2 text-blue-700 font-semibold hover:gap-4 transition-all"
              >

                {expanded ? "Show Less" : "Read Full Message"}

                <ArrowRight size={18} />

              </button>

              {/* Signature */}

              <div className="mt-16">

                {/* <img
                  src="/signature.png"
                  alt=""
                  className="w-36"
                /> */}

                <h4 className="text-2xl font-bold text-slate-900 mt-3">

                  Dr. Prasun Kumar Pariya

                </h4>

                <p className="text-slate-500">

                  Principal

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}