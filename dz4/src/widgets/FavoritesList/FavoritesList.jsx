import MovieCard from "../../entietes/movie/MovieCard";


const FavoritesList = ({ favorites }) => {

  if (favorites.length === 0) {
    return <p>Favorites list is empty</p>;
  }

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      {favorites.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          poster={movie.poster}
          year={movie.year}
          isFavorite={true}
        />
      ))}
    </div>
  );
};

export default FavoritesList;