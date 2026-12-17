import MealCard, { type MealCardProps } from '../components/MealCard.tsx';
import "../styles/FavoritesPage.css"
import { getSession, getUsers} from "../services/authService.ts"
import { getMealById } from "../DAOs/MealDAO.tsx"
import { useEffect, useState } from "react";
import { removeMealFromFavs} from '../services/favoriteMealService.ts';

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
    } catch (error) {
        alert(
            error instanceof Error
                ? error.message
                : "Could not remove favorite"
        );
    }
    };


    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (meals.length === 0) return <p>No favorites yet.</p>;

    return <MealGrid meals={meals} onRemove={handleRemove}/>;
}
export default FavoritesPage;
