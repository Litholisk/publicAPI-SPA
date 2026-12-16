import type { Ingredient } from "../model/Ingredient";

interface MealSearchProps {
    query: string;
    categories: string[];
    areas: string[];
    ingredients: Ingredient[];
}

async function mealSearchService({ query, categories, areas, ingredients }: MealSearchProps): Promise<MealSummary[]> {



    return []; // base case: no results found
}

export default mealSearchService;
