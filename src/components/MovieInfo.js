function MovieInfo({ movies }) {
  return (
    <div className="movie-info">
      <h2>Movie Information</h2>

      {movies.map((movie, index) => (
        <div key={index}>
          <p><b>Name:</b> {movie.name}</p>
          <p><b>Genre:</b> {movie.genre}</p>
          <p><b>Director:</b> {movie.director}</p>
          <p><b>Year:</b> {movie.year}</p>
          <p>{movie.description}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default MovieInfo;