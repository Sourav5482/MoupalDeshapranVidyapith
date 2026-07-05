import { Camera, Image } from "lucide-react";
import hero from "../../assets/gallery/1.jpg";

export default function GalleryHero() {
  return (
    <section className="relative h-[70vh] overflow-hidden">

      {/* Background */}

      <img
        src={hero}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-900/20" />

      {/* Content */}

      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center px-6">

        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20">

            <Camera size={18} className="text-amber-400" />

            <span className="uppercase tracking-[4px] text-white text-sm font-semibold">
              School Gallery
            </span>

          </div>

          <h1 className="text-white text-5xl lg:text-7xl font-black mt-8 leading-tight">

            Every Picture
            <br />

            <span className="text-amber-400">
              Tells Our Story
            </span>

          </h1>

          <p className="mt-8 text-slate-200 text-lg leading-8 max-w-2xl">

            Explore unforgettable moments of learning,
            celebrations, sports, achievements and campus life
            at Moupal Deshapran Vidyapith.

          </p>

          <div className="flex gap-10 mt-12">

            <div>

              <h2 className="text-4xl font-bold text-white">
                500+
              </h2>

              <p className="text-slate-300">
                Photos
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold text-white">
                30+
              </h2>

              <p className="text-slate-300">
                Albums
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold text-white">
                10+
              </h2>

              <p className="text-slate-300">
                Events
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Floating Card */}

      <div className="absolute bottom-8 right-8 hidden lg:block">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-8 py-6">

          <Image
            size={40}
            className="text-white mb-3"
          />

          <p className="text-white font-semibold">
            Capturing Memories
          </p>

          <p className="text-slate-300 text-sm mt-2">
            One Moment at a Time
          </p>

        </div>

      </div>

    </section>
  );
}