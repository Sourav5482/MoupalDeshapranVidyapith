export default function GalleryFilter({ categories, activeCategory, onCategoryChange }) {

  return (
    <section className="bg-white sticky top-20 z-30 border-b">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex overflow-x-auto gap-4 py-6 scrollbar-hide">

          {categories.map((item) => (

            <button
              key={item.name}
              onClick={() => onCategoryChange(item.name)}
              className={`whitespace-nowrap px-7 py-3 rounded-full transition-all duration-300 font-medium
              ${
                activeCategory === item.name
                  ? "bg-blue-700 text-white shadow-lg"
                  : "bg-slate-100 hover:bg-blue-50 text-slate-700"
              }`}
            >

              {item.name}

              <span className="ml-2 text-xs opacity-80">({item.count})</span>

            </button>

          ))}

        </div>

      </div>

    </section>
  );
}   