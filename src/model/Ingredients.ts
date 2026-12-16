export type IngredientCategory = 
    | "Vegetables"
    | "Fruits"
    | "Meat"
    | "Seafood"
    | "Dairy & Eggs"
    | "Grains"
    | "Spices"
    | "Beverages"
    | "Other";

export type IngredientUnit = 
    | "pcs"
    | "g"
    | "kg"
    | "oz" 
    | "lb"
    | "ml"
    | "L"
    | "cup"
    | "tbsp"
    | "tsp";

export interface Ingredient {
    id: string;
    userId: string;
    name: string;
    quantity: number;
    unit: IngredientUnit;
    category: IngredientCategory;
    createdAt: string;
    updatedAt: string;
}    