import { getAllAreas, getAllCategories, getAllIngredients, getMealsByArea, getMealsByCategory, getMealsByIngredient, getMealsByName } from "../DAOs/MealDAO";
import type { MealSummary } from "../model/MealSummary";
import type { MealSearchCriteria } from "../model/ModelSearchCriteria";

export async function search({ query, categories, areas, ingredients }: MealSearchCriteria): Promise<MealSummary[]> {

    if (query.trim()) {
        const meals = awaitOrReturnEmptyArray(getMealsByName(query.trim()));

    }

    const groups: MealSummary[][] = [];

    if (categories.length > 0)
        groups.push(unionById(await Promise.all(
            categories.map(c => awaitOrReturnEmptyArray(getMealsByCategory(toApiParam(c))))
        )));
    if (areas.length > 0)
        groups.push(unionById(await Promise.all(
            areas.map(c => awaitOrReturnEmptyArray(getMealsByArea(toApiParam(c))))
        )));
    if (ingredients.length > 0)
        groups.push(unionById(await Promise.all(
            ingredients.map(c => awaitOrReturnEmptyArray(getMealsByIngredient(toApiParam(c.toLowerCase()))))
        )));

    return []; // base case: no results found
}

export async function getFilterOptions() {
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

async function awaitOrReturnEmptyArray<T>(p: Promise<T[]>): Promise<T[]> {
    try {
        return await p;
    } catch {
        return [];
    }
}

const toApiParam = (name: string) => name.trim().replace(/ /g, "_");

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

