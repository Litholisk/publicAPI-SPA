import { useState } from "react";
import DropdownFilter from "../components/DropdownFilter";
import SearchBar from "../components/SearchBar";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { useMealSearch } from "../hooks/useMealSearch";
import { type MealSearchCriteria } from "../model/ModelSearchCriteria";

function RecipesPage () {
    const [searchCriteria, setSearchCriteria] = useState<MealSearchCriteria>({ query: "", categories: [], areas: [], ingredients: [] });
    const { options } = useFilterOptions();
    const { results, loading, error } = useMealSearch(searchCriteria);

    return (
        <>
            <h1>Discover new recipes</h1>

            <SearchBar setQuery={q => setSearchCriteria(c => ({ ...c, query: q }))} />
            <DropdownFilter label="Categories" options={options.categories} onChange={selected => setSearchCriteria(c => ({ ...c, categories: selected}))} />
            <DropdownFilter label="Cuisines" options={options.areas} onChange={selected => setSearchCriteria(c => ({ ...c, areas: selected}))} />
            <DropdownFilter label="Ingredients" options={options.ingredients} onChange={selected => setSearchCriteria(c => ({ ...c, ingredients: selected}))} />
            {/* <SearchResultsGrid items={results} /> */}
        </>
    )
}

export default RecipesPage;
