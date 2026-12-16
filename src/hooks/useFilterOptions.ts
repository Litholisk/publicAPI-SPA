import { useEffect, useState } from "react";
import type { FilterOptions } from "../model/FilterOptions";
import { getFilterOptions } from "../services/mealSearchService";

export function useFilterOptions() {
    const [options, setOptions] = useState<FilterOptions>({
        categories: [], areas: [], ingredients: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        getFilterOptions()
            .then(data => { if (!ignore) setOptions(data); })
            .catch(() => { if (!ignore) setError("Couldn't load filters"); })
            .finally(() => { if (!ignore) setLoading(false); });
        return () => { ignore = true; };
    }, []);   // empty deps → runs once on mount

    return { options, loading, error };
}
