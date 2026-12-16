import MealCard, { type MealCardProps } from '../components/MealCard.tsx';
import "../styles/FavoritesPage.css"
import type { User, StoredUser } from "../model/User";
import { getSession, getUsers, saveUsers } from "../services/authService.ts"
import type { Meal } from "../model/Meal.tsx"
import { getMealById } from "../DAOs/MealDAO.tsx"
import { useEffect, useState } from "react";
interface MealGridProps {
    meals: MealCardProps[];
    count?: number;
}

function MealGrid({meals, count = meals.length}: MealGridProps) {
    return (
        <div className="gridDisplay">
            {meals.slice(0, count).map((meal) => (
                <MealCard key={meal.name} name={meal.name} image={meal.image}/>
            ))}
        </div>
    );
}

function FavoritesPage() {
    const [meals, setMeals] = useState<MealCardProps[]>([]);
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

                const favorites = await Promise.all(
                    user.favoriteMeals.map((id) => getMealById(id))
                );

                setMeals(favorites.map((meal) => ({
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

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (meals.length === 0) return <p>No favorites yet.</p>;

    return <MealGrid meals={meals} />;
}
export default FavoritesPage;
