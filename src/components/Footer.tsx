import '../styles/Footer.css';
import {Link} from 'react-router-dom'

const currentYear = new Date().getFullYear();
function Footer(){
    return(
        <footer className="footer">

            <div className="footer-content">

                <div className="footer-brand">
                    <h2>Chef Cherie</h2>
                    <p>Cook smarter. Eat Better. Life is Short.</p>
                </div>

                <div className="footer-link">
                    <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/recipes">Recipes</Link></li>
                           <li><Link to="/kitchen">My Kitchen</Link></li>
                            <li><Link to="/favorites">Favorites</Link></li>
                        </ul>
                </div>

                <div className="footer-about">
                    <h3>About US</h3>
                        <p>Helping you discover recipes, manage ingredients, and reduce food waste.</p>
                </div>
            </div>

                <div className="footer-bottom">
                    <p>©️ {currentYear} Chef Cherie. All Rights Reserved</p>
                </div>
        </footer>
    )
}
export default Footer;