import MealCard, { type MealCardProps } from '../components/MealCard.tsx';
import "../styles/FavoritesPage.css"
import { getSession, getUsers} from "../services/authService.ts"
import { getMealById } from "../DAOs/MealDAO.tsx"
import { useEffect, useState } from "react";
import { removeMealFromFavs} from '../services/favoriteMealService.ts';
import {Link} from "react-router-dom";
import toast from 'react-hot-toast';
interface FavoriteMeal extends MealCardProps{
    id: number;
}
interface MealGridProps {
    meals: FavoriteMeal[];
    count?: number;
    onRemove: (id: number) => void;
}

function MealGrid({meals, count = meals.length, onRemove}: MealGridProps) {
    return (
        <div className="gridDisplay">
            {meals.slice(0, count).map((meal) => (
                <MealCard key={meal.id} name={meal.name} image={meal.image} onRemove={() => onRemove(meal.id)}/>
            ))}
        </div>
    );
}

function FavoritesPage() {
    const [meals, setMeals] = useState<FavoriteMeal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadFavorites() {
            try {
                const sessionId = getSession()?.id;
                const user = getUsers().find((u) => u.id === sessionId);
                if (!user) {
                    throw new Error("User not found");
                }

                const favorites = await Promise.all((user.favoriteMeals ?? []).map((id) => getMealById(id)));

                setMeals(favorites.map((meal) => ({
                    id: meal.idMeal,
                    name: meal.strMeal,
                    image: meal.strMealThumb,
                })));
            } catch (err) {
                setError(err instanceof Error ? err.message : "Could not load favorites");
            } finally {
                setLoading(false);
            }
        }

        loadFavorites();
    }, []);

    const handleRemove = (id: number) => {
    try {
        removeMealFromFavs(id);
        setMeals((previousMeals) =>
            previousMeals.filter((meal) => meal.id !== id)
        );
        toast.success("Recipe removed from favorites!");
    } catch (error) {
        toast.error(
            error instanceof Error
                ? error.message
                : "Could not remove favorite"
        );
    }
    };


    return (
    <section className="favorites-page">
        <div className="favorites-header">
            <h1>Your Favorite Recipes</h1>
            <p>Keep all the recipes you love in one place.</p>

            {!loading && !error && (
                <span className="favorites-count">
                    {meals.length} saved {meals.length === 1 ? "recipe" : "recipes"}
                </span>
            )}
        </div>

        {loading ? (
            <p className="favorites-message">
                Loading your favorite recipes...
            </p>
        ) : error ? (
            <p className="favorites-error" role="alert">
                {error}
            </p>
        ) : meals.length === 0 ? (
            <div className="favorites-empty">
                <span className="favorites-empty-icon">♡</span>
                <h2>No favorites yet</h2>
                <p>Discover delicious recipes and save the ones you love.</p>

                <Link to="/recipes" className="favorites-browse-button">
                    Browse Recipes
                </Link>
            </div>
        ) : (
            <MealGrid meals={meals} onRemove={handleRemove} />
        )}
    </section>
);
}
export default FavoritesPage;
