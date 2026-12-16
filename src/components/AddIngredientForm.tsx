import { useState } from "react";
import type { FormEvent } from "react";
import type {Ingredient,IngredientCategory,IngredientUnit} from "../model/Ingredients";
import { addIngredients, editIngredient } from "../services/inventoryService";
import "../styles/AddIngredientForm.css";

const categories: IngredientCategory[] = [
    "Vegetables",
    "Fruits",
    "Meat",
    "Seafood",
    "Dairy & Eggs",
    "Grains",
    "Spices",
    "Beverages",
    "Other"
];

const units: IngredientUnit[] = [
    "pcs",
    "g",
    "kg",
    "oz",
    "lb",
    "ml",
    "L",
    "cup",
    "tbsp",
    "tsp"
];

interface AddIngredientFormProps {
    userId: string; onIngredientAdded: () => void;
    editingIngredient ?: Ingredient;
    onCancel ?: () => void;
}

function AddIngredientForm({userId, onIngredientAdded, editingIngredient, onCancel} : AddIngredientFormProps){

    const [name, setName] = useState(editingIngredient?.name ?? "");
    const [quantity, setQuantity] = useState(editingIngredient?.quantity.toString() ??"1");
    const [unit, setUnit] = useState<IngredientUnit>(editingIngredient?.unit ?? "pcs");
    const [category, setCategory] = useState<IngredientCategory>(editingIngredient?.category ?? "Other");
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        try {

            if(editingIngredient){
                editIngredient(userId, editingIngredient.id, name, Number(quantity), unit, category);
            } else {
                addIngredients(userId, name, Number(quantity), unit, category);
            }

            setName("");
            setQuantity("1");
            setUnit("pcs");
            setCategory("Other");

            onIngredientAdded();

        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to save ingredient.");
        }
    }
        return (
        <form id="ingredient-form"className="add-ingredient-form"onSubmit={handleSubmit}><h2>{editingIngredient ? "Edit Ingredient" : "Add Ingredient"}</h2>

            <div className="ingredient-form-group">
                <label htmlFor="ingredient-name"> Ingredient Name</label>
                <input id="ingredient-name" type="text" placeholder="e.g. Chicken" value={name} onChange={event => setName(event.target.value)} required/>
            </div>

            <div className="ingredient-form-group">
                <label htmlFor="ingredient-quantity"> Quantity </label>
                <input id="ingredient-quantity" type="number" min={editingIngredient ? 0 : 0.01} step="any" value={quantity} onChange={event => setQuantity(event.target.value)}required/>
            </div>

            <div className="ingredient-form-group">
                <label htmlFor="ingredient-unit">Unit</label>
                <select id="ingredient-unit" value={unit} onChange={event =>setUnit(event.target.value as IngredientUnit)}>
                    {units.map(item => (<option key={item} value={item}>{item}</option>))}
                </select>
            </div>

            <div className="ingredient-form-group">
                <label htmlFor="ingredient-category">Category</label>
                <select id="ingredient-category" value={category} onChange={event => setCategory(event.target.value as IngredientCategory)}>
                    {categories.map(item => (<option key={item} value={item}>{item}</option>))}
                </select>
            </div>

            {error && (<p className="ingredient-error" role="alert">{error}</p>)}

            <button type="submit" className="add-ingredient-button">{editingIngredient ? "Save Changes" : "Add Ingredient"}</button>
            {editingIngredient && (<button type="button" className="cancel-edit-button" onClick={onCancel}>Cancel</button>)}
        </form>
    );
}

export default AddIngredientForm;
