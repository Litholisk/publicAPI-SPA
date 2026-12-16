import type { Area } from "../model/Area";
import type { Category } from "../model/Category";
import type { Ingredient } from "../model/Ingredient";
import type { Meal } from "../model/Meal";
import type { MealAPIRaw } from "../model/MealAPIRaw";
import type { MealSummary } from "../model/MealSummary";

export async function getMealsByName(name: string): Promise<Meal[]> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: MealAPIRaw[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meal found for "${name}"`);
    }

    const data = json.meals;

    return data.map((meal): Meal => {
        const strIngredients: string[] = [];
        const strMeasures: string[] = [];

        for (let i = 1; i <= 20; i++) {
            const ingr = meal[`strIngredient${i}` as keyof MealAPIRaw] as string | null;
            const measure = meal[`strMeasure${i}` as keyof MealAPIRaw] as string | null;
            if (ingr && ingr.trim() !== "") {
                strIngredients.push(ingr.trim());
                strMeasures.push(measure?.trim() ?? "");
            }
        }

        return {
            idMeal: meal.idMeal,
            strMeal: meal.strMeal,
            strMealAlternate: meal.strMealAlternate,
            strCategory: meal.strCategory,
            strArea: meal.strArea,
            strCountry: meal.strCountry,
            strInstructions: meal.strInstructions,
            strMealThumb: meal.strMealThumb,
            strTags: meal.strTags,
            strYoutube: meal.strYoutube,
            strIngredients,
            strMeasures,
            strSource: meal.strSource,
            strImageSource: meal.strImageSource,
            strCreativeCommonsConfirmed: meal.strCreativeCommonsConfirmed,
            dateModified: new Date(meal.dateModified)

        };
    });

}

export async function getRandomMeal(): Promise<Meal> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/random.php`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: MealAPIRaw[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meal found`);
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
        dateModified: data.dateModified ? new Date(data.dateModified) : null

    };

}

export async function getMealById(id: number): Promise<Meal> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: MealAPIRaw[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meal found for "${id}"`);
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
        dateModified: data.dateModified ? new Date(data.dateModified) : null

    };

}

export async function getMealsByFirstLetter(letter: string): Promise<MealSummary[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);

    if (!response.ok) {
        throw new Error(`Meals not found (Status: ${response.status})`);
    }

    const json: { meals: MealSummary[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meals found for "${letter}"`);
    }

    const data = json.meals;

    return data.map((meal): MealSummary => {

        return {
            strMeal: meal.strMeal,
            strMealThumb: meal.strMealThumb,
            idMeal: meal.idMeal,
            strArea: meal.strArea,
            strCountry: meal.strCountry
        };
    }); 

}

export async function getMealsByIngredient(ingredient: string): Promise<MealSummary[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);

    if (!response.ok) {
        throw new Error(`Meals not found (Status: ${response.status})`);
    }

    const json: { meals: MealSummary[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meals found for "${ingredient}"`);
    }

    const data = json.meals;

    return data.map((meal): MealSummary => {

        return {
            strMeal: meal.strMeal,
            strMealThumb: meal.strMealThumb,
            idMeal: meal.idMeal,
            strArea: meal.strArea,
            strCountry: meal.strCountry
        };
    }); 

}

export async function getMealsByCategory(category: string): Promise<MealSummary[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);

    if (!response.ok) {
        throw new Error(`Meals not found (Status: ${response.status})`);
    }

    const json: { meals: MealSummary[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meals found for "${category}"`);
    }

    const data = json.meals;

    return data.map((meal): MealSummary => {

        return {
            strMeal: meal.strMeal,
            strMealThumb: meal.strMealThumb,
            idMeal: meal.idMeal,
            strArea: meal.strArea,
            strCountry: meal.strCountry
        };
    });
}

export async function getMealsByArea(area: string): Promise<MealSummary[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);

    if (!response.ok) {
        throw new Error(`Meals not found (Status: ${response.status})`);
    }

    const json: { meals: MealSummary[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meals found for "${area}"`);
    }

    const data = json.meals;

    return data.map((meal): MealSummary => {

        return {
            strMeal: meal.strMeal,
            strMealThumb: meal.strMealThumb,
            idMeal: meal.idMeal,
            strArea: meal.strArea,
            strCountry: meal.strCountry
        };
    });

}

export async function getAllCategories(): Promise<string[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);

    if (!response.ok) {
        throw new Error(`Not found (Status: ${response.status})`);
    }

    const json: { categories: { strCategory: string }[] } = await response.json();
    const json: { categories: { strCategory: string }[] } = await response.json();

    return json.categories.map((category) => category.strCategory);
    return json.categories.map((category) => category.strCategory);

}

export async function getAllAreas(): Promise<string[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);

    if (!response.ok) {
        throw new Error(`Not found (Status: ${response.status})`);
    }

    const json: { meals: { strArea: string }[] } = await response.json();

    return json.meals.map((meal) => meal.strArea);

}

async function getAllCountries(): Promise<string[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);

    if (!response.ok) {
        throw new Error(`Not found (Status: ${response.status})`);
    }

    const json: { meals: { strCountry: string | null }[] } = await response.json();

    return json.meals
        .map((meal) => meal.strCountry)
        .filter((country): country is string => Boolean(country));
}

export async function getAllIngredients(): Promise<Ingredient[]> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: Ingredient[] | null } = await response.json();
    const json: { meals: Ingredient[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No ingredients found`);
    }

    return json.meals.map((ingredient): Ingredient => ({
        idIngredient: ingredient.idIngredient,
        strIngredient: ingredient.strIngredient,
        strDescription: ingredient.strDescription
    }));
    return json.meals.map((ingredient): Ingredient => ({
        idIngredient: ingredient.idIngredient,
        strIngredient: ingredient.strIngredient,
        strDescription: ingredient.strDescription
    }));
}
