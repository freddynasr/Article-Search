import { SearchBox } from "./components/SearchBox";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <header className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Article Search
          </h1>
          <p className="mt-2 text-zinc-600">
            Type keywords or phrases to search. Matches are highlighted.
          </p>
        </header>
        <SearchBox />
      </main>
    </div>
  );
}
