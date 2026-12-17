import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Navbar.css';

import chefCherieImage from '../assets/chef-cherie.png';

function Navbar(){
    const {user, isAuthenticated, logout} = useAuth();
    return (
        <nav className="navbar">
            <h2 className="navbar-logo">
                <NavLink to="/"> 
                    <img src={chefCherieImage}/>
                    Chef Cherie
                 </NavLink>
            </h2>
            <ul className="navbar-links">
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/recipes">Recipes</NavLink></li>
                <li><NavLink to="/kitchen">Kitchen</NavLink></li>
                <li><NavLink to="/favorites">Favorites</NavLink></li>
            </ul>
            {isAuthenticated ? (
                <div className="navbar-auth">
                    <span className="navbar-user">
                        Welcome, {user?.fullName}   
                    </span>
                    <button type="button" className="logout-button" onClick={logout}>Logout</button>
                </div>) : (
                    <NavLink to="/login" className="login-button">Login</NavLink>
                )
                }
        </nav>
    
    )
} 
export default Navbar;
