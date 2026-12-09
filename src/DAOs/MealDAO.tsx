import type { Meal } from "../model/Meal";
import type { MealAPIRaw } from "../model/MealAPIRaw";

async function getMealFetch(name: string): Promise<Meal> {
    const response = await fetch(`www.themealdb.com/api/json/v1/1/search.php?s=${name}`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const data: MealAPIRaw = await response.json();

    let ingrCount: number = 1;
    const myIngrs: string[] = [];
    let myIngr: string = data.strIngredient1;
    myIngrs.push(myIngr);
    while (myIngr != null) {
        myIngr = data.strIngredient
    }

    return {
        idMeal: data.idMeal,
        strMeal: data.strMeal,
        strMealAlternate: data.strMealAlternate,
        strCategory: data.strCategory,
        strArea: data.strArea,
        strCountry: data.strCountry,
        strInstructions: data.strInstructions,
        strMealThumb: data.strMealThumb,
        strTags: data.strTags,
        strYoutube: data.strYoutube,

    }
}
export { getMealFetch }