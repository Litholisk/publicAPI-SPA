import type { MealSummary } from "../model/MealSummary";
import "../styles/SearchResultsGrid.css";
import {CiHeart} from 'react-icons/ci';
import {saveMealToFavs} from '../services/favoriteMealService';


interface MealSummaryCardProps {
    meal: MealSummary;
}

function MealSummaryCard({ meal }: MealSummaryCardProps) {
    const origin = meal.strArea ?? meal.strCountry;

const handleSave = async () => {
    try {
        await saveMealToFavs(meal.strMeal);
        alert("Meal saved to favorites");
    } catch (error) {
        alert(error instanceof Error ? error.message : "Could not save meal");
    }
};
    return (
        <article className="meal-summary-card">
            <img
                className="meal-summary-thumb"
                src={meal.strMealThumb}
                alt={meal.strMeal}
                loading="lazy"
            />
            <div className="meal-summary-info">
                <h3>{meal.strMeal}</h3>
                {origin && <p>{origin}</p>}
                <button type="button" onClick={handleSave} aria-label="Add to favorites"><CiHeart/></button>
            </div>
        </article>
    );
}

export default MealSummaryCard;
