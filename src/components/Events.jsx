import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import event1 from "../assets/events/1.jpg";
import event2 from "../assets/events/2.jpg";
import event3 from "../assets/events/3.jpg";
import event4 from "../assets/events/4.jpg";

const upcomingEvents = [
  {
    image: event1,
    title: "Annual Science Exhibition",
    date: "25 July 2026",
    time: "10:00 AM",
    location: "School Auditorium",
  },
  {
    image: event2,
    title: "Independence Day Celebration",
    date: "15 August 2026",
    time: "8:30 AM",
    location: "Main Ground",
  },
  {
    image: event3,
    title: "Teachers' Day",
    date: "5 September 2026",
    time: "11:00 AM",
    location: "Assembly Hall",
  },
  {
    image: event4,
    title: "Annual Sports Meet",
    date: "18 December 2026",
    time: "9:00 AM",
    location: "Playground",
  },
];

const pastEvents = [
  {
    image: event2,
    title: "World Environment Day",
    date: "5 June 2026",
    time: "Completed",
    location: "School Campus",
  },
  {
    image: event3,
    title: "Rabindra Jayanti",
    date: "9 May 2026",
    time: "Completed",
    location: "Auditorium",
  },
];

export default function Events() {
  const [tab, setTab] = useState("upcoming");

  const scrollRef = useRef(null);

  const events =
    tab === "upcoming"
      ? upcomingEvents
      : pastEvents;

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-28 bg-slate-50"> 
    

      <div className="max-w-7xl mx-auto px-0">

        {/* Heading */}

        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-14">

          <div>

            <span className="uppercase tracking-[5px] text-blue-700 font-semibold">
              School Events
            </span>

            <h2 className="text-5xl font-bold mt-3">
              Celebrating Every Moment
            </h2>

            <p className="mt-5 text-slate-600 max-w-2xl">
              Explore upcoming celebrations,
              competitions, and memorable events
              that shape campus life.
            </p>

          </div>

          <div className="flex gap-4">

            <button
              onClick={() => setTab("upcoming")}
              className={`px-6 py-3 rounded-full font-medium transition ${
                tab === "upcoming"
                  ? "bg-blue-700 text-white"
                  : "bg-white"
              }`}
            >
              Upcoming
            </button>

            <button
              onClick={() => setTab("past")}
              className={`px-6 py-3 rounded-full font-medium transition ${
                tab === "past"
                  ? "bg-blue-700 text-white"
                  : "bg-white"
              }`}
            >
              Past
            </button>

          </div>

        </div>

        {/* Arrows */}

        <div className="flex justify-end gap-3 mb-6">

          <button
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full bg-white shadow hover:bg-blue-700 hover:text-white transition"
          >
            <ChevronLeft className="mx-auto" />
          </button>

          <button
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full bg-white shadow hover:bg-blue-700 hover:text-white transition"
          >
            <ChevronRight className="mx-auto" />
          </button>

        </div>

        {/* Cards */}

        <div
          ref={scrollRef}
          className="flex gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
        >

          {events.map((event, index) => (

            <div
              key={index}
              className="min-w-[350px] bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition duration-500 snap-start group"
            >

              <div className="overflow-hidden">

                <img
                  src={event.image}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-7">

                <h3 className="text-2xl font-bold">
                  {event.title}
                </h3>

                <div className="mt-6 space-y-3 text-slate-600">

                  <div className="flex gap-3">

                    <Calendar size={18} />

                    {event.date}

                  </div>

                  <div className="flex gap-3">

                    {tab === "upcoming" ? (
                      <Clock size={18} />
                    ) : (
                      <CheckCircle2
                        size={18}
                        className="text-green-600"
                      />
                    )}

                    {event.time}

                  </div>

                  <div className="flex gap-3">

                    <MapPin size={18} />

                    {event.location}

                  </div>

                </div>

                <button className="mt-8 text-blue-700 font-semibold flex items-center gap-2">

                  {tab === "upcoming"
                    ? "Register Now"
                    : "View Gallery"}

                  <ArrowRight size={18} />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}