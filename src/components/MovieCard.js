function MovieCard(props) {
  return (
    <div className="movie-card">
      <img src={props.movie.img} alt="Movie" />

      <h2>{props.movie.name}</h2>

      <p>Genre: {props.movie.genre}</p>

      <p>Year: {props.movie.year}</p>

      <button>Watch</button>
    </div>
  );
}

export default MovieCard;