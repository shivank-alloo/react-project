import { createContext,useState,useEffect,useContext } from "react";
import {useMemo} from "react"

const MovieContext =createContext()
export const useMovieContext = ()=>{return( useContext(MovieContext))} 

export function UseMovieProvider ({children}) {
    const [favorites,setFavorites] = useState([])
    useEffect(()=>{
        const storedFavorites = localStorage.getItem("favorites")
        if(storedFavorites) setFavorites(JSON.parse(storedFavorites))
    },[])

    useEffect(()=> {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites])

    const addFavorites = (movie)=>{
        setFavorites(prev => [...prev,movie])
    }

    const removeFavorites = (movie)=>{
        //My Logic
        // const newArr = favorites.filter(item => item.id!=movie.id);
        // setFavorites(prev => [...prev,newArr])

        //Better Logic

        setFavorites(prev => prev.filter(item => item.id != movie.id))
    }
const isFavorite = (movie) => {
     return favorites.some(item => item.id === movie.id)
}

const value = useMemo(()=>({
    favorites:favorites,
    addFavorites:addFavorites,
    removeFavorites:removeFavorites,
    isFavorite:isFavorite
}),[favorites]);
    return <MovieContext.Provider value = {value}>
        {children}
    </MovieContext.Provider>
}