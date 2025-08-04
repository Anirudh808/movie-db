const MovieCard = ({ movie: { Title, Year, Poster } }) => {
  return (
    <div className="movie-card flex flex-col justify-between">
      <img src={Poster !== "N/A" ? Poster : "/no-movie.png"} alt={Title} />

      <div className="mt-4">
        <h3>{Title}</h3>

        <div className="content">
          <p className="year">{Year ? Year : "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
