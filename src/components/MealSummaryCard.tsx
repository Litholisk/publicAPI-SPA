import type { MealSummary } from "../model/MealSummary";
import "../styles/SearchResultsGrid.css";

interface MealSummaryCardProps {
    meal: MealSummary;
    onClick: (mealId: number) => void;
}

function MealSummaryCard({ meal, onClick }: MealSummaryCardProps) {
    const origin = meal.strArea ?? meal.strCountry;

    return (
        <button className="meal-summary-button"
            onClick={() => onClick(meal.idMeal)}
        >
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
                </div>
            </article>
        </button>
    );
}

export default MealSummaryCard;
