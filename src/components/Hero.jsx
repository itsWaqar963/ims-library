import { TOPIC_TAGS } from "../utils/tags";


export default function Hero({ searchTerm, setSearchTerm }) {

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-gray-600">
            Islamic Literature • Research Papers • Community Articles
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Research Papers, Books, and Scholarly Work{" "}
            <span className="text-gray-900">—</span>{" "}
            <span className="block sm:inline">
              in one digital library for the IMS Community
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-gray-600">
            Search and access resources, publish your work, and explore research
            shared by the IMS community.
          </p>

          {/* Search Bar (visual only) */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label htmlFor="search" className="sr-only">
                Search resources
              </label>

              <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title, author, topic, or keyword..."
                className="w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none
                          focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
              />

            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 sm:w-auto"

            >
              Search
            </button>
          </div>

          {/* Visual placeholders (chips) */}
          <div className="mt-6 flex flex-wrap gap-2">
            {TOPIC_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border bg-white px-3 py-1 text-xs text-gray-700 hover:bg-gray-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
