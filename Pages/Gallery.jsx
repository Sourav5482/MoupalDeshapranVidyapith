import { useMemo, useState } from "react";
import GalleryHero from "../src/components/Gallery/GalleryHero";
import GalleryFilter from "../src/components/Gallery/GalleryFilter";
import gallery1 from "../src/assets/gallery/1.jpg";
import gallery2 from "../src/assets/gallery/2.jpg";
import gallery3 from "../src/assets/gallery/3.jpg";
import gallery4 from "../src/assets/gallery/4.jpg";
import gallery5 from "../src/assets/gallery/5.jpg";
import gallery6 from "../src/assets/gallery/6.jpg";
import gallery7 from "../src/assets/gallery/7.jpg";
import gallery8 from "../src/assets/gallery/8.jpg";

export default function FullGallery() {
  const photos = useMemo(
    () => [
      {
        id: 1,
        src: gallery1,
        title: "Morning Assembly",
        category: "Academic",
        date: "2026-01-15",
        description: "Students gathered for the morning assembly and announcements.",
      },
      {
        id: 2,
        src: gallery2,
        title: "Inter-House Football",
        category: "Sports",
        date: "2026-02-10",
        description: "Inter-house football finals with exciting performances.",
      },
      {
        id: 3,
        src: gallery3,
        title: "Chemistry Lab Session",
        category: "Science",
        date: "2026-03-02",
        description: "Hands-on practical class in the school science lab.",
      },
      {
        id: 4,
        src: gallery4,
        title: "Annual Cultural Program",
        category: "Cultural",
        date: "2026-03-21",
        description: "Dance, music and drama performances on annual function day.",
      },
      {
        id: 5,
        src: gallery5,
        title: "Science Exhibition",
        category: "Science",
        date: "2026-04-08",
        description: "Students showcasing innovation through project models.",
      },
      {
        id: 6,
        src: gallery6,
        title: "Campus Green Drive",
        category: "Campus",
        date: "2026-04-22",
        description: "Tree plantation and cleanliness awareness program on campus.",
      },
      {
        id: 7,
        src: gallery7,
        title: "Educational Tour",
        category: "Tours",
        date: "2026-05-03",
        description: "One-day educational excursion for middle and senior classes.",
      },
      {
        id: 8,
        src: gallery8,
        title: "Classroom Learning",
        category: "Academic",
        date: "2026-05-27",
        description: "Interactive classroom session with collaborative learning.",
      },
      {
        id: 9,
        src: gallery8,
        title: "Classroom Learning",
        category: "Academic",
        date: "2026-05-27",
        description: "Interactive classroom session with collaborative learning.",
      },
    ],
    []
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") {
      return photos;
    }

    return photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, photos]);

  const categories = useMemo(() => {
    const names = ["Sports", "Academic", "Science", "Cultural", "Campus", "Tours"];
    return [
      { name: "All", count: photos.length },
      ...names.map((name) => ({
        name,
        count: photos.filter((photo) => photo.category === name).length,
      })),
    ];
  }, [photos]);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () =>
    setLightboxIndex((prev) =>
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  const showNext = () =>
    setLightboxIndex((prev) =>
      prev === filteredPhotos.length - 1 ? 0 : prev + 1
    );

  const albums = [
    { title: "Annual Sports Day", count: "46 Photos", cover: gallery2 },
    { title: "Science Exhibition", count: "32 Photos", cover: gallery5 },
    { title: "Cultural Evening", count: "51 Photos", cover: gallery7 },
    { title: "Campus Life", count: "28 Photos", cover: gallery1 },
  ];

  const featuredPhoto = filteredPhotos[0] || photos[0];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <>
      <GalleryHero />
      <GalleryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* Next Components */}

      

      {/* Featured Album */}

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-blue-700 font-semibold uppercase tracking-wide text-sm">
              Featured Album
            </p>
            <h3 className="text-3xl font-bold text-slate-900 mt-3">Annual Day Highlights</h3>
            <p className="text-slate-600 mt-4 leading-relaxed">
              A vibrant collection of performances, celebrations, and student achievements captured
              during one of our most memorable campus events.
            </p>
            <button
              onClick={() => openLightbox(0)}
              className="mt-6 px-6 py-3 rounded-full bg-blue-700 text-white font-medium hover:bg-blue-800 transition"
            >
              Open {activeCategory} Highlights
            </button>
          </div>

          <button
            onClick={() => openLightbox(0)}
            className="group relative overflow-hidden rounded-3xl shadow-2xl"
          >
            <img
              src={featuredPhoto.src}
              alt={featuredPhoto.title}
              className="w-full h-[360px] object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30" />
            <span className="absolute bottom-5 left-5 text-white font-semibold text-lg">
              {featuredPhoto.title}
            </span>
          </button>
        </div>
      </section>

      {/* Masonry Gallery */}

      <section className="bg-slate-50 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-700 font-semibold uppercase tracking-wide text-sm">Masonry Gallery</p>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 mb-8">
            {activeCategory === "All"
              ? "Quick Glimpse Across Activities"
              : `${activeCategory} Moments`}
          </h3>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                onClick={() => openLightbox(index)}
                className="mb-4 w-full overflow-hidden rounded-2xl shadow-md"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full object-cover hover:scale-[1.02] transition duration-300"
                />
                <div className="bg-white p-3 text-left">
                  <p className="text-slate-900 font-semibold">{photo.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{photo.category} • {photo.date}</p>
                  <p className="text-sm text-slate-600 mt-2">{photo.description}</p>
                </div>
              </button>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <p className="text-slate-500 mt-6">No photos found in this category yet.</p>
          )}
        </div>
      </section>

      {/* Albums */}

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-700 font-semibold uppercase tracking-wide text-sm">Albums</p>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 mb-8">
            Browse Albums By Theme
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {albums.map((album, index) => (
              <button
                key={album.title}
                onClick={() => openLightbox(index)}
                className="text-left rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition"
              >
                <img src={album.cover} alt={album.title} className="w-full h-44 object-cover" />
                <div className="p-4">
                  <p className="font-semibold text-slate-900">{album.title}</p>
                  <p className="text-sm text-slate-500 mt-1">{album.count}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/85 px-4 py-10 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white text-3xl leading-none"
            aria-label="Close lightbox"
          >
            ×
          </button>

          <button
            onClick={showPrev}
            className="absolute left-4 md:left-10 text-white text-4xl leading-none"
            aria-label="Previous image"
          >
            ‹
          </button>

          <img
            src={filteredPhotos[lightboxIndex].src}
            alt={filteredPhotos[lightboxIndex].title}
            className="max-h-[82vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain"
          />

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-xl text-center max-w-[90vw]">
            <p className="font-semibold">{filteredPhotos[lightboxIndex].title}</p>
            <p className="text-sm text-slate-200">{filteredPhotos[lightboxIndex].description}</p>
          </div>

          <button
            onClick={showNext}
            className="absolute right-4 md:right-10 text-white text-4xl leading-none"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}

    </>
  );
}