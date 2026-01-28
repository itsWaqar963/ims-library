export default function BookCard({ item }) {
  const title = item?.title || item?.fileName || "Untitled";
  const type = item?.type || "PDF";
  const topics = Array.isArray(item?.topics) ? item.topics : [];

  return (
    <article className="group flex h-full flex-col rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full border bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700">
          {type}
        </span>

        {/* Visual icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border bg-gray-50 text-xs font-semibold text-gray-700">
          PDF
        </div>
      </div>

      {/* Content (flex-1 keeps button aligned at bottom) */}
      <div className="flex flex-1 flex-col">
        <h3 className="mt-4 line-clamp-2 text-base font-semibold text-gray-900">
          {title}
        </h3>

        {item?.fileName && (
          <p className="mt-1 line-clamp-1 text-xs text-gray-500">
            {item.fileName}
          </p>
        )}

        {/* Topics */}
        {topics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="rounded-full border bg-white px-2.5 py-1 text-[11px] text-gray-700"
              >
                {topic}
              </span>
            ))}
            {topics.length > 4 && (
              <span className="rounded-full border bg-white px-2.5 py-1 text-[11px] text-gray-500">
                +{topics.length - 4} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action */}
      <div className="mt-5">
        {item?.downloadURL ? (
          <a
            href={item.downloadURL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            Open PDF
          </a>
        ) : (
          <button
            disabled
            className="inline-flex w-full items-center justify-center rounded-lg bg-gray-200 px-4 py-2.5 text-sm font-medium text-gray-500"
          >
            No Link
          </button>
        )}
      </div>
    </article>
  );
}
