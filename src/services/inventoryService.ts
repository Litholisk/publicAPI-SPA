import type {Ingredient, IngredientCategory, IngredientUnit} from "../model/Ingredients"

const INVENTORY_KEY = "chef_cherie_inventory";

function getAllIngredients() : Ingredient[]{
    const ingredients = localStorage.getItem(INVENTORY_KEY);
    return ingredients ? JSON.parse(ingredients) : [];
}

function saveIngredients(ingredients: Ingredient[]): void {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(ingredients));
}

export function getIngredients(userId: string): Ingredient[]{
    const ingredients = getAllIngredients();
    return ingredients.filter(ingredients => ingredients.userId === userId);
}

export function addIngredients(userId: string, name: string, quantity: number, unit: IngredientUnit, category: IngredientCategory
): Ingredient {

    const normalizedName = name.trim();

    if (!normalizedName) {
        throw new Error("Ingredient name is required.");
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error("Quantity must be greater than zero.");
    }

    const ingredients = getAllIngredients();

    const now = new Date().toISOString();

    const existingIngredient = ingredients.find(ingredient => ingredient.userId === userId 
        && ingredient.name.toLowerCase() === normalizedName.toLowerCase() 
        && ingredient.unit === unit);
    
    if(existingIngredient){
        existingIngredient.quantity += quantity;
        existingIngredient.updatedAt = new Date().toISOString();

        saveIngredients(ingredients);
        return existingIngredient;
    }
    const newIngredient: Ingredient = {id: crypto.randomUUID(), userId, name: normalizedName, quantity, unit, category, createdAt: now, updatedAt: now};

    ingredients.push(newIngredient);

    saveIngredients(ingredients);

    return newIngredient;
}

export function updateQuantity(
    userId: string, ingredientId: string, change: number): Ingredient{
        
        const ingredients = getAllIngredients();
        const ingredient = ingredients.find(item => item.id === ingredientId && item.userId === userId);

        if(!ingredient){
            throw new Error ("Ingredient not found.");
        }

        const newQunatity = ingredient.quantity + change;

        if(!Number.isFinite(newQunatity) || newQunatity < 0){
            throw new Error("Invalid quantity.");
        }
        ingredient.quantity = newQunatity;
        ingredient.updatedAt = new Date().toISOString();

        saveIngredients(ingredients);
        return ingredient; 
}

export function editIngredient(userId: string, ingredientId: string, name: string, quantity: number, unit: IngredientUnit, category: IngredientCategory): Ingredient {
    const ingredients = getAllIngredients();
    const ingredient = ingredients.find(item => item.id === ingredientId && item.userId === userId);

    if (!ingredient) {
        throw new Error("Ingredient not found.");
    }

    const normalizedName = name.trim();

    if (!normalizedName) {
        throw new Error("Ingredient name is required.");
    }

    if (!Number.isFinite(quantity) || quantity < 0) {
        throw new Error("Invalid quantity.");
    }

    const duplicate = ingredients.some(
        item =>
            item.id !== ingredientId &&
            item.userId === userId &&
            item.name.toLowerCase() === normalizedName.toLowerCase() &&
            item.unit === unit
    );

    if (duplicate) {
        throw new Error("This ingredient already exists.");
    }

    ingredient.name = normalizedName;
    ingredient.quantity = quantity;
    ingredient.unit = unit;
    ingredient.category = category;
    ingredient.updatedAt = new Date().toISOString();

    saveIngredients(ingredients);

    return ingredient;
}

export function deleteIngredient (userId: string, ingredientId: string) : void {
    const ingredients = getAllIngredients();
    
    const updatedIngredients = ingredients.filter(item => !(item.id === ingredientId && item.userId === userId));

    saveIngredients(updatedIngredients);
}

export function getAvailableIngredients(userId: string): Ingredient[]{
    return getIngredients(userId).filter(ingredient => ingredient.quantity > 0);
}

//Function to remove duplicate names, normalizes capitalization, and returns ingredients names suitable for recipe lookup.
export function getAvailableIngredientNames(userId: string): string[]{
    const ingredients = getAvailableIngredients(userId);

    return[...new Set(
        ingredients.map(ingredient => ingredient.name.trim().toLowerCase())
    )];
}
