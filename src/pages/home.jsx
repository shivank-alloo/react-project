import { useEffect, useState } from "react"
import MovieCard from "../components/movieCardComponent"
import {searchMovies,getPopularMovies} from '../services/api'
MovieCard
import "../css/Home.css"



function Home() {
const [searchQuery,setSearchQuery] = useState("") 
const [movies,setMovies] = useState([])
const [error,setError] = useState(null)
const [loading,setLoading] = useState(true)
useEffect(()=>{
    const loadPopularMovies = async () => {
        try{
            const popularMovies = await getPopularMovies()
            setMovies(popularMovies)

        }catch(error){
            console.log(error);
            setError("failed to fetch movies")
        }
        finally {
            setLoading(false)
        }
    }
loadPopularMovies()
},[])
    
    const handlesearch = async(e) => {
        e.preventDefault()
        if(!searchQuery.trim()) return
        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
        }catch(err) {
            console.log(err);
            setError("failed te search movies...")
        }finally{
            setLoading(false)
        }
    }
    return <div className="home">
        <form onSubmit={handlesearch} className="search-form">
            <input type="text" placeholder="search for movies...." onChange={(e)=> setSearchQuery(e.target.value)} />
            <button type="submit" className="search-button">search</button>
        </form>
        {error && <div className="error-message" >{error} </div>}
        {loading ? (<div className=""></div>):
        (<div className="movies-grid">
         { movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}
            </div> )}

    </div>

}

export default Home