import "./App.css";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import MovieInfo from "./components/MovieInfo";
import Feedback from "./components/Feedback";

import img1 from "./images/1.jpg";
import img2 from "./images/2.jpg";
import img3 from "./images/3.jpg";
import img4 from "./images/4.jpg";
import img5 from "./images/5.jpg";
import img6 from "./images/6.jpg";

function App() {
  const movies = [
    {
      name: "Avatar",
      genre: "Action",
      director: "James Cameron",
      year: "2009",
      description: "Avatar is one of the most successful science fiction movies in the world.",
      img: img1,
    },
    {
      name: "Titanic",
      genre: "Drama",
      director: "James Cameron",
      year: "1997",
      description: "A romantic story on the famous Titanic ship.",
      img: img2,
    },
    {
      name: "The Batman",
      genre: "Action",
      director: "Matt Reeves",
      year: "2022",
      description: "Batman protects Gotham City from dangerous criminals.",
      img: img3,
    },
    {
      name: "Joker",
      genre: "Crime",
      director: "Todd Phillips",
      year: "2019",
      description: "The story of Arthur Fleck becoming the Joker.",
      img: img4,
    },
    {
      name: "Interstellar",
      genre: "Sci-Fi",
      director: "Christopher Nolan",
      year: "2014",
      description: "A journey through space to save humanity.",
      img: img5,
    },
    {
      name: "Spider-Man",
      genre: "Action",
      director: "Jon Watts",
      year: "2021",
      description: "Spider-Man fights villains and protects the city.",
      img: img6,
    },
  ];

  const comments = [
    "Avatar is an amazing movie.",
    "Titanic has a touching story.",
    "The Batman is full of action.",
    "Joker has a unique character.",
    "Interstellar is one of the best sci-fi movies.",
    "Spider-Man is exciting and fun.",
  ];

  return (
    <div className="container">
      <Navbar />

      <div className="content">
        <MovieInfo movies={movies} />

        <div className="right">
          {movies.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
      </div>

      <Feedback comments={comments} />
    </div>
  );
}

export default App;