import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  MonitorSmartphone,
  Trophy,
} from "lucide-react";

import academic from "../assets/why/academic.jpg";
import faculty from "../assets/why/faculty.jpg";
import digital from "../assets/why/digital.jpg";
import sports from "../assets/why/sports.jpg";
import { ShieldCheck } from "lucide-react";
const features = [
  {
    title: "Academic Excellence",
    description:
      "A strong academic foundation supported by innovative teaching methods, disciplined learning, and consistent student achievement.",
    icon: BookOpen,
    image: academic,
  },
  {
  title: "Discipline & Values",
  description:
    "We foster discipline, respect, responsibility, and integrity, helping students develop strong character and lifelong values in a supportive environment.",
  icon: ShieldCheck,
  image: faculty,
},
  {
  title: "Hands-on Learning",
  description:
    "We encourage practical learning through experiments, projects, workshops, and real-world activities that help students understand concepts by doing, not just reading.",
  icon: MonitorSmartphone, // You may want to change this icon
  image: digital,
},
  {
    title: "Sports & Co-Curricular",
    description:
      "Balanced development through sports, cultural activities, leadership opportunities, and creative expression.",
    icon: Trophy,
    image: sports,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-24">

          <span className="uppercase tracking-[6px] text-blue-700 font-semibold">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-5xl md:text-6xl font-bold text-slate-900">
            The Pillars of Excellence
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            Every child deserves an environment where knowledge,
            values, creativity, and confidence grow together.
            These are the foundations that define
            <span className="font-semibold text-slate-900">
              {" "}
              Moupal Deshapran Vidyapith.
            </span>
          </p>

        </div>

        {/* Features */}

        <div className="space-y-32">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >

                {/* Image */}

                <div className="group">

                  <div className="overflow-hidden rounded-[30px]">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[430px] object-cover transition duration-700 group-hover:scale-105"
                    />

                  </div>

                </div>

                {/* Content */}

                <div>

                  <div className="flex items-center gap-4 mb-6">

                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center">

                      <Icon
                        size={26}
                        className="text-blue-700"
                      />

                    </div>

                    <div className="h-px flex-1 bg-slate-200"></div>

                  </div>

                  <h3 className="text-4xl font-bold text-slate-900 leading-tight">

                    {item.title}

                  </h3>

                  <p className="mt-8 text-lg leading-9 text-slate-600">

                    {item.description}

                  </p>

                  <button className="group mt-10 inline-flex items-center gap-3 font-semibold text-blue-700">

                    Discover More

                    <ArrowUpRight
                      size={18}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                  </button>

                </div>

              </div>

            );
          })}

        </div>

      </div>

    </section>
  );
}