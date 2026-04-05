import "../css/MovieCard.css"
import { useMovieContext } from "../context/movieContext"
function MovieCard({ movie }) {
    const {isFavorite, addFavorites, removeFavorites} = useMovieContext()
    const favorite = isFavorite(movie)

    function onFavouriteClick(e) {
        e.preventDefault()
        if (favorite) {
            removeFavorites(movie)
        }else addFavorites(movie)
    }


    return <div className="movie-card" >
        <div className="movie-poster">
        <img 
  src={movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : "https://via.placeholder.com/500x750?text=No+Image"} 
  alt={movie.title} 
/>
            <div className="movie-overlay">
                <button className={`favourite-btn ${favorite ? ".active":"" }`} onClick={onFavouriteClick}>
                    ♡
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.relese_date?.split("-")[0]}</p>
        </div>
    </div>
}

export default MovieCard