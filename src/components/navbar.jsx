import "../css/Navbar.css"
import {Link} from 'react-router-dom'
function NavBar(){
    return <nav className="navbar">
        <div className="navbar-brand">
        <Link to="/">Movie App</Link>
        </div> 
        <div className='nav-links'>
            <Link to= "/">Home</Link>
            <Link to= "/favorite">Favorite</Link>
        </div>
        </nav>
}

export default NavBar 