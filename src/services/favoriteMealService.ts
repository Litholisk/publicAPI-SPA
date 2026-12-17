import { getMealsByName } from "../DAOs/MealDAO.tsx";
import { getSession, getUsers, saveUsers } from "./authService.ts";


export async function saveMealToFavs(name: string) {
    const users = getUsers();
    const user = users.find((u) => u.id === getSession()?.id);
    if(!user){
        throw new Error("No users were found");
    }
    user.favoriteMeals ??= [];

    const myMeal = await getMealsByName(name);
    if(!myMeal.length){
        throw new Error("Meal not found");
    }
    const myId = myMeal[0].idMeal;
    if (!user.favoriteMeals.includes(myId)) {
        user.favoriteMeals.push(myId);
        saveUsers(users);
    }

}
export function removeMealFromFavs(id: number): void {
    const users = getUsers();

    const user = users.find(
        (u) => u.id === getSession()?.id
    );

    if (!user) {
        throw new Error("No users were found");
    }

    user.favoriteMeals = (user.favoriteMeals ?? []).filter(
        (mealId) => mealId !== id
    );

    saveUsers(users);
}