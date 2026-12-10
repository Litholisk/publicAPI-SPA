import '../styles/HomePage.css';
import FeatureCard from '../components/FeatureCard.tsx';
import {Link} from 'react-router-dom'

import foodImage from '../assets/food-image.png';

function HomePage(){
    return (
        <main className="Homepage">
            <section className="smart">
                <div className="smart-content">
                    <p className="smart-tagline">
                        Cook smarter. Eat better. Life is Short.
                    </p>
                    <h1>Great meals start in your kitchen</h1>
                    <p className="smart-description">
                        Discover declicious recipes, manage your ingredients, and turn
                        everyday food into extraordinary meals.
                    </p>
                    <div className="smart-buttons"> 
                        <Link to="/recipes" className = "primary-button">Explore Recipes</Link>
                        <Link to="/kitchen" className="secondary-button">My Kitchen</Link>
        
                    </div>
                </div>

                <div className="smart-image">
                    <img src={foodImage} alt="A freshly prepared healthy meal"/>
                </div>
            
            <p>Discover delicious receipes.</p>
        
        </section>
        <section className="feature-section">
            <h2> Your everyday cooking campanion</h2>
            <p className="features-description">Everything you need to make cooking simpler, smarter, and more enjoyable</p>
            <div className="features-grid">
                <FeatureCard icon="🍳"
                            title="Discover Recipes"
                            description="Explore delicious recipes from around the world."
                            buttonText="Browse Recipes"
                            path="/recipes"
                />
                <FeatureCard icon="🛒"
                            title="My Kitchen"
                            description="Add, remove, and manage your available ingredients"
                            buttonText="Manage Kitchen"
                            path="/kitchen"
                />
                <FeatureCard icon="🥘"
                            title="What can I cook?"
                            description="Find recipes using ingredients you already have."
                            buttonText="Find Meals"
                            path="/recommendations"
                />                    
            </div>
        </section>
        </main>
    )
}
export default HomePage;