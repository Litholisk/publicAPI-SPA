import { getMealsByName } from "../DAOs/MealDAO.tsx";
import { getSession, getUsers, saveUsers } from "./authService.ts";


export async function saveMealToFavs(name: string) {
    const users = getUsers();
    const sessionId = getSession()?.id;
    const user = users.find(u => u.id === sessionId);

    if (!user) {
        throw new Error("No users were found");
    }

    const myMeal = getMealsByName(name);
    const myId = (await myMeal)[0].idMeal;
    if (!user.favoriteMeals.includes(myId)) {
        user.favoriteMeals.push(myId);
        saveUsers(users);
    }

}
