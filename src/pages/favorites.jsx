import "../css/Favorites.css"
import { useMovieContext } from "../context/movieContext"
import MovieCard from "../components/movieCardComponent"
function Favorite (){
    const{favorites} = useMovieContext()
    const movies = favorites.map((movie,index)=>{
       return <MovieCard key={index} movie = {movie} />
    })
    return <div className="favorite-empty">
    {movies}
    </div>
}

export default Favorite