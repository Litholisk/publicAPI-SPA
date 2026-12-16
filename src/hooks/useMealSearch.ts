import { useEffect, useState } from "react";
import type { MealSummary } from "../model/MealSummary";
import type { MealSearchCriteria } from "../model/ModelSearchCriteria";
import { search } from "../services/mealSearchService";

export function useMealSearch(criteria: MealSearchCriteria) {
    const [results, setResults] = useState<MealSummary[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        const timer = setTimeout(async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await search(criteria);
                if (!ignore) setResults(data);
            } catch {
                if (!ignore) setError("Search failed");
            } finally {
                if (!ignore) setLoading(false);
            }
        }, 300);

        return () => { ignore = true; clearTimeout(timer); };
    }, [criteria]);

    return { results, loading, error }
}
