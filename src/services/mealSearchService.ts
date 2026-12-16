import { getAllAreas, getAllCategories, getAllIngredients, getMealsByArea, getMealsByCategory, getMealsByIngredient, getMealsByName } from "../DAOs/MealDAO";
import type { FilterOptions } from "../model/FilterOptions";
import type { Meal } from "../model/Meal";
import type { MealSearchCriteria } from "../model/MealSearchCriteria";
import type { MealSummary } from "../model/MealSummary";

export async function search({ query, categories, areas, ingredients }: MealSearchCriteria): Promise<MealSummary[]> {

    // if query is typed in
    if (query.trim()) {
        const meals = await valueOrEmptyArray(
            getMealsByName(encodeURIComponent(query.trim()))
        );

        return meals.filter(m =>
            (!categories.length || categories.includes(m.strCategory)) &&
            (!areas.length || areas.includes(m.strArea)) &&
            (!ingredients.length ||
                ingredients.some(i => m.strIngredients.includes(i)))
        ).map(toSummary);
    }

    // if categories are selected
    const groups: MealSummary[][] = [];

    if (categories.length > 0)
        groups.push(unionById(await Promise.all(
            categories.map(c => valueOrEmptyArray(getMealsByCategory(toApiParam(c))))
        )));
    if (areas.length > 0)
        groups.push(unionById(await Promise.all(
            areas.map(c => valueOrEmptyArray(getMealsByArea(toApiParam(c))))
        )));
    if (ingredients.length > 0)
        groups.push(unionById(await Promise.all(
            ingredients.map(c => valueOrEmptyArray(getMealsByIngredient(toApiParam(c.toLowerCase()))))
        )));

    if (groups.length === 0) return []; // no criteria, show all or nothing
    return groups.reduce(intersectById); // intersect results over all criteria
}

export async function getFilterOptions(): Promise<FilterOptions> {
    const [categories, areas, ingredients] = await Promise.allSettled([
        getAllCategories(),
        getAllAreas(),
        getAllIngredients()
    ]);

    return {
        categories: categories.status === "fulfilled" ? categories.value : [],
        areas: areas.status === "fulfilled" ? areas.value : [],
        ingredients: ingredients.status === "fulfilled" ? ingredients.value.map(i => i.strIngredient) : []
    };
}

async function valueOrEmptyArray<T>(p: Promise<T[]>): Promise<T[]> {
    try {
        return await p;
    } catch {
        return [];
    }
}

const toApiParam = (name: string) => encodeURIComponent(name.trim().replace(/ /g, "_"));

function unionById(lists: MealSummary[][]): MealSummary[] {
    const map = new Map<number, MealSummary>();
    for (const list of lists)
        for (const meal of list) map.set(meal.idMeal, meal);
    return [...map.values()];
}

function intersectById(a: MealSummary[], b: MealSummary[]): MealSummary[] {
    const ids = new Set(b.map(m => m.idMeal));
    return a.filter(m => ids.has(m.idMeal));
}

function toSummary(m: Meal): MealSummary {
    return {
        strMeal: m.strMeal,
        strMealThumb: m.strMealThumb,
        idMeal: m.idMeal,
        strArea: m.strArea,
        strCountry: m.strCountry
    };
}

