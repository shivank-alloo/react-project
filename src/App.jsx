import "./css/App.css"
import { useState } from 'react'
import MovieCard from './components/movieCardComponent'
import {BrowserRouter , Routes, Route,Outlet} from 'react-router-dom'
import Home from './pages/home';
import Favorite from '../src/pages/favorites'
import NavBar from "./components/navbar"

import { UseMovieProvider } from "./context/movieContext";
function App (){


  return (<div>
  <UseMovieProvider >
  <Routes>
    <Route path = '/'element= {<Layout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="/Favorite" element={<Favorite/>}/>
   </Route>
  </Routes>
  </UseMovieProvider>
  </div>)
}

function Layout() {

  return <div>
    <NavBar/>
    <Outlet/>
   
  </div>
}

export default App 