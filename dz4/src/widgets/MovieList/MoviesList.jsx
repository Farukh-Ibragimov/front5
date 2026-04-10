import MovieCard from "../../entietes/movie/MovieCard";


const MovieList = ({ movies, onAdd, favorites }) => {
  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          poster={movie.poster}
          year={movie.year}
          onAdd={() => onAdd(movie)}
          isFavorite={favorites.some(f => f.id === movie.id)}
        />
      ))}
    </div>
  );
};

export default MovieList;