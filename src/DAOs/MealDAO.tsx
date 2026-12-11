import type { Meal } from "../model/Meal";
import type { MealAPIRaw } from "../model/MealAPIRaw";

async function cleanMealByName(name: string): Promise<Meal> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: MealAPIRaw[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meal found for "${name}"`);
    }

    const data = json.meals[0];
    
    for (let i = 1; i <= 20; i++) {
        const ingr = data[`strIngredient${i}` as keyof MealAPIRaw] as string | null;
        if (ingr && ingr.trim()) {
            const measure = data[`strMeasure${i}` as keyof MealAPIRaw] as string | null;
            strIngredients.push(ingr.trim());
            strMeasures.push(measure?.trim() ?? "");
        }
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
        strIngredients,
        strMeasures,
        strSource: data.strSource,
        strImageSource: data.strImageSource,
        strCreativeCommonsConfirmed: data.strCreativeCommonsConfirmed,
        dateModified: new Date(data.dateModified)

    };

}