import type { User, StoredUser } from "../model/User";
import { getSession, getUsers, saveUsers } from "./authService.ts"
import type { MealCardProps } from "../components/MealCard.tsx"
import { getMealsByName } from "../DAOs/MealDAO.tsx"


export async function saveMealToFavs(name: string) {
    const userArr = getUsers().filter(User => {
        return User.id === getSession()?.id;
    });

    if (userArr.length === 0) {
        throw new Error("No users were found");
    }

    const user = userArr[0];
    const myMeal = getMealsByName(name);
    const myId = (await myMeal)[0].idMeal;
    if (!user.favoriteMeals.includes(myId)) {
        user.favoriteMeals.push(myId);
        saveUsers(getUsers());
    }
    
}