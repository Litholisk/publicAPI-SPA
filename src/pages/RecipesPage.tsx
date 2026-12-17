import { useState } from "react";
import DropdownFilter from "../components/DropdownFilter";
import SearchBar from "../components/SearchBar";
import SearchResultsGrid from "../components/SearchResultsGrid";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { useMealSearch } from "../hooks/useMealSearch";
import { type MealSearchCriteria } from "../model/MealSearchCriteria";

function RecipesPage () {
    const [searchCriteria, setSearchCriteria] = useState<MealSearchCriteria>({ query: "", categories: [], areas: [], ingredients: [] });
    const [selectedMealId, setSelectedMealId] = useState<number>();
    const { options } = useFilterOptions();
    const { results, loading, error } = useMealSearch(searchCriteria);

    return (
        <>
            <h1>Discover new recipes</h1>

            <SearchBar setQuery={q => setSearchCriteria(c => ({ ...c, query: q }))} />
            <DropdownFilter label="Categories" options={options.categories} onChange={selected => setSearchCriteria(c => ({ ...c, categories: selected}))} />
            <DropdownFilter label="Cuisines" options={options.areas} onChange={selected => setSearchCriteria(c => ({ ...c, areas: selected}))} />
            <DropdownFilter label="Ingredients" options={options.ingredients} onChange={selected => setSearchCriteria(c => ({ ...c, ingredients: selected}))} />
            <SearchResultsGrid results={results} loading={loading} error={error} onSelect={setSelectedMealId} />
        </>
    )
}

export default RecipesPage;
