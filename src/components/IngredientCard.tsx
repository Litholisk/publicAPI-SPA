import type { Ingredient } from "../model/Ingredients";
import "../styles/IngredientCard.css";

interface IngredientCardProps {
    ingredient: Ingredient;
    onQuantityChange: (id: string, change: number) => void;
    onDelete: (id: string) => void;
    onEdit: (ingredient: Ingredient) => void;
}

function IngredientCard({ingredient, onQuantityChange, onDelete, onEdit
}: IngredientCardProps) {

    return (
        <article className="ingredient-card">

            <div className="ingredient-info">
                <h3>{ingredient.name}</h3>
                <p>{ingredient.category}</p>
            </div>

            <div className="ingredient-quantity">

                <button type="button" aria-label={`Decrease ${ingredient.name} quantity`} disabled={ingredient.quantity === 0}
                    onClick={() =>onQuantityChange(ingredient.id, -Math.min(1, ingredient.quantity))}>    
                    −
                </button>

                <span>
                    {ingredient.quantity} {ingredient.unit}
                </span>

                <button type="button" aria-label={`Increase ${ingredient.name} quantity`}
                    onClick={() => onQuantityChange(ingredient.id, 1)} >
                    +
                </button>

            </div>

            {ingredient.quantity === 0 && (
                <span className="out-of-stock">Out of stock</span>
            )}

            <button type="button" className="edit-ingredient-button" onClick={() =>onEdit(ingredient)}>Edit</button>

            <button type="button" className="delete-ingredient-button"
                onClick={() => onDelete(ingredient.id)}>Delete
            </button>

        </article>
    );
}

export default IngredientCard;