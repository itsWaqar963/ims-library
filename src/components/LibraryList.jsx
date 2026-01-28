import BookCard from "./BookCard";

export default function LibraryList({ items, isLoading }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Library Catalog
          </h2>

          <p className="mt-1 text-sm text-gray-600">
            Recently uploaded resources.
          </p>

          {/* ✅ Day 18: loading / empty / list states */}
          {isLoading ? (
            <p className="mt-6 text-sm text-gray-600">
              Loading catalog...
            </p>
          ) : items.length === 0 ? (
            <p className="mt-6 text-sm text-gray-600">
              No uploads yet. Upload a PDF to see it here.
            </p>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <BookCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
