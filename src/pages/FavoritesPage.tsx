import MealCard, { type MealCardProps } from '../components/MealCard.tsx';
import "../styles/FavoritesPage.css"
import type { User, StoredUser } from "../model/User";
import { getSession, getUsers, saveUsers } from "../services/authService.ts"
import type { Meal } from "../model/Meal.tsx"
import { getMealById } from "../DAOs/MealDAO.tsx"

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
    let meals = [];
    const userArr = getUsers().filter(User => {
        return User.id === getSession()?.id;
    });

    if (userArr.length === 0) {
        throw new Error("No users were found");
    }
    const user = userArr[0];
    const favsLength = user.favoriteMeals.length;
    for(let i = 0; i < favsLength; i++) {
        const myMeal = getMealById(user.favoriteMeals[i]);

    }


    <MealGrid meals={meals} count={favsLength} />
}