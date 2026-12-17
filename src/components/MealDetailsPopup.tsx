import { useMealDetails } from "../hooks/useMealDetails";
import "../styles/MealDetailsPopup.css";

interface MealDetailsPopupProps {
    mealId: number;
}

function MealDetailsPopup({ mealId }: MealDetailsPopupProps) {
    const { meal, loading, error } = useMealDetails(mealId);

    if (loading) {
        return <p className="meal-details-status">Loading recipe...</p>;
    }

    if (error || !meal) {
        return (
            <p className="meal-details-status meal-details-error">
                {error ?? "Recipe not found"}
            </p>
        );
    }

    const origin = meal.strArea ?? meal.strCountry;
    const tags = meal.strTags
        ? meal.strTags.split(",").map(t => t.trim()).filter(Boolean)
        : [];
    const steps = meal.strInstructions
        ? meal.strInstructions.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
        : [];

    return (
        <article className="meal-details">
            <header className="meal-details-header">
                <img
                    className="meal-details-thumb"
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                />
                <div className="meal-details-heading">
                    <h2>{meal.strMeal}</h2>
                    <p className="meal-details-meta">
                        {[meal.strCategory, origin].filter(Boolean).join(" · ")}
                    </p>
                    {tags.length > 0 && (
                        <ul className="meal-details-tags">
                            {tags.map(tag => <li key={tag}>{tag}</li>)}
                        </ul>
                    )}
                    <div className="meal-details-links">
                        {meal.strYoutube && (
                            <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
                                Watch on YouTube
                            </a>
                        )}
                        {meal.strSource && (
                            <a href={meal.strSource} target="_blank" rel="noopener noreferrer">
                                Original recipe
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <section className="meal-details-section">
                <h3>Ingredients</h3>
                <ul className="meal-details-ingredients">
                    {meal.strIngredients.map((ingredient, i) => (
                        <li key={`${ingredient}-${i}`}>
                            <span className="meal-details-measure">{meal.strMeasures[i]}</span>
                            <span>{ingredient}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="meal-details-section">
                <h3>Instructions</h3>
                <div className="meal-details-instructions">
                    {steps.map((step, i) => <p key={i}>{step}</p>)}
                </div>
            </section>
        </article>
    );
}

export default MealDetailsPopup;
