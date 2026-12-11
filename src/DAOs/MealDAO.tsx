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

async function getRandomMeal(): Promise<Meal> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https//www.themealdb.com/api/json/v1/1/random.php`);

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
        dateModified: new Date(data.dateModified)

    };

}

async function findMealById(id: number): Promise<Meal> {
    const strIngredients: string[] = [];
    const strMeasures: string[] = [];

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${id}`);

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
        dateModified: new Date(data.dateModified)

    };

}

async function mealsByFirstLetter(letter: string): Promise<Meal[]> {
    

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);

    if (!response.ok) {
        throw new Error(`Meal not found (Status: ${response.status})`);
    }

    const json: { meals: MealAPIRaw[] | null } = await response.json();

    if (!json.meals || json.meals.length === 0) {
        throw new Error(`No meal found for "${letter}"`);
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