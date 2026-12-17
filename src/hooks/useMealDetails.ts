import { useEffect, useState } from "react";
import { getMealById } from "../DAOs/MealDAO";
import type { Meal } from "../model/Meal";

export function useMealDetails(mealId: number) {
    const [meal, setMeal] = useState<Meal>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;

        const load = async () => {
            try {
                const data = await getMealById(mealId);
                if (!ignore) setMeal(data);
            } catch {
                if (!ignore) setError("Search for meal details failed");
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        load();

        return () => { ignore = true };
    }, [mealId]);

    return { meal, loading, error }
}
