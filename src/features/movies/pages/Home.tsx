import { useMoviesQuery } from "../queries";

export default function Home() {
  const { data: movies = [], isLoading } = useMoviesQuery();

  if (isLoading) {
    return <h2>Loading movies...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie List</h1>

      {movies.map((movie) => (
        <div key={movie.id}>
          <h3>{movie.movieName}</h3>
          <button>Book Now</button>
        </div>
      ))}
    </div>
  );
}
