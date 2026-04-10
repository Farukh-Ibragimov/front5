import { useState } from "react";
import { movies } from "../../shared/data/movie";
import FavoritesList from "../../widgets/FavoritesList/FavoritesList";
import MovieList from "../../widgets/MovieList/MoviesList";


const HomePage = () => {

  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (movie) => {

    const exists = favorites.some(f => f.id === movie.id);

    if (!exists) {
      setFavorites([...favorites, movie]);
    }

  };

  return (
    <div>

      <h1>Movie Store</h1>

      <MovieList
        movies={movies}
        onAdd={addToFavorites}
        favorites={favorites}
      />

      <h2>Favorites</h2>

      <FavoritesList favorites={favorites} />

    </div>
  );
};

export default HomePage;