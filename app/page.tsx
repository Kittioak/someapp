import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MovieCard from "@/components/MovieCard";
import { getPopularMovies } from "@/lib/api";

export default async function Home() {
  const movies = await getPopularMovies();

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <section>
            <h1 className="mb-8 text-3xl font-bold md:text-4xl lg:text-5xl">
              Popular Now
            </h1>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
