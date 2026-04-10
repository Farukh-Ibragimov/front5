const MovieCard = ({ title, poster, year, onAdd, isFavorite }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 200 }}>
      <img src={poster} alt={title} width="100%" />

      <h3>{title}</h3>
      <p>{year}</p>

      <button
      style={{cursor:"pointer"}}
        onClick={onAdd}
        disabled={isFavorite}
      >
        {isFavorite ? "Added" : "Add to Favorites"}
      </button>
    </div>
  );
};

export default MovieCard;