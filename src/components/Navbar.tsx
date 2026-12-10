import '../styles/Navbar.css'
import { NavLink} from 'react-router-dom';

function Navbar(){
    return (
        <nav className="navbar">
            <h2 className="navbar-logo">
                <NavLink to="/"> 👨‍🍳 Chef Cherie</NavLink>
            </h2>
            <ul className="navbar-links">
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/recipes">Recipes</NavLink></li>
                <li><NavLink to="/kitchen">Kitchen</NavLink></li>
                <li><NavLink to="/favorites">Favorites</NavLink></li>
            </ul>
            <NavLink to="/login" className="login-button">Login</NavLink>
        </nav>
    
    )
} 
export default Navbar;