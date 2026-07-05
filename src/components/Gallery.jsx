import { Link } from "react-router-dom";
import img1 from "../assets/gallery/1.jpg";
import img2 from "../assets/gallery/2.jpg";
import img3 from "../assets/gallery/3.jpg";
import img4 from "../assets/gallery/4.jpg";
import img5 from "../assets/gallery/5.jpg";
import img6 from "../assets/gallery/6.jpg";
import img7 from "../assets/gallery/7.jpg";
import img8 from "../assets/gallery/8.jpg";

const images = [
  {
    image: img1,
    title: "Sports Day",
  },
  {
    image: img2,
    title: "Science Fair",
  },
  {
    image: img3,
    title: "Annual Function",
  },
  {
    image: img4,
    title: "School Trip",
  },
  {
    image: img5,
    title: "Blood Donation Camp",
  },
  {
    image: img6,
    title: "School",
  },
  {
    image: img7,
    title: "Inner View",
  },
  {
    image: img8,
    title: "School Ground",
  },
];

export default function Gallery() {
  return (
    <section className=" bg-slate-50 overflow-hidden ">
      
<div className="max-[100vw] mx-auto px-6 text-center ">
  <h1 className="text-4xl font-bold text-slate-900 align-center" >Gallery</h1>
</div>

      <div className="max-w-7xl mx-auto px-6 text-center mb-16">

  {/* Small Label */}

  <div className="inline-flex items-center gap-3 mb-5">

    <div className="w-12 h-[2px] bg-blue-600 rounded-full"></div>

    <span className="uppercase tracking-[6px] text-blue-700 text-sm font-semibold">
      Capturing Moments
    </span>

    <div className="w-12 h-[2px] bg-blue-600 rounded-full"></div>

  </div>

  {/* Heading */}

  <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">

    Every Picture
    <br />

    <span className="text-blue-700 relative">

      Tells Our Story

      <svg
        className="absolute -bottom-3 left-0 w-full"
        viewBox="0 0 300 18"
        fill="none"
      >
        <path
          d="M5 12C80 2 160 2 295 12"
          stroke="#F59E0B"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

    </span>

  </h2>

  {/* Description */}

  <p className="mt-8 max-w-3xl mx-auto text-slate-600 text-lg leading-8">

    From inspiring classrooms to unforgettable celebrations,
    every moment at <span className="font-semibold text-slate-900">
      Moupal Deshapran Vidyapith
    </span> reflects our commitment to learning, friendship,
    creativity, and lifelong memories.

  </p>

</div>

      {/* Row 1 */}

      <div className="mt-16 overflow-hidden group">

        <div className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused]">

          {[...images, ...images].map((item, index) => (

            <div
              key={index}
              className="relative mx-4 w-[340px] h-[240px] rounded-3xl overflow-hidden flex-shrink-0 shadow-xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition duration-700 hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <h3 className="absolute bottom-5 left-5 text-white font-semibold text-xl">
                {item.title}
              </h3>

            </div>

          ))}

        </div>

      </div>

      {/* Row 2 */}

      <div className="mt-8 overflow-hidden group">

        <div className="flex w-max animate-marquee-right group-hover:[animation-play-state:paused]">

          {[...images, ...images].map((item, index) => (

            <div
              key={index}
              className="relative mx-4 w-[340px] h-[240px] rounded-3xl overflow-hidden flex-shrink-0 shadow-xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition duration-700 hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <h3 className="absolute bottom-5 left-5 text-white font-semibold text-xl">
                {item.title}
              </h3>

            </div>

          ))}

        </div>
          
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-700 to-indigo-700 px-8 py-3 font-semibold text-white shadow-lg shadow-blue-700/30 transition-all duration-300  "
        >
          View Full Gallery
          <span className="text-lg">→</span>
        </Link>
      </div>
    </section>
  );
}