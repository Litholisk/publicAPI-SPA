import { useState } from "react";
import SearchBar from "../components/SearchBar";
import type { Meal } from "../model/Meal";
import MealSearchService from "../services/MealSearchService";

function RecipesPage () {
    const [searchResults, setSearchResults] = useState<Meal[]>();
    const [categoriesFilter, setCategoriesFilter] = useState<string[]>();
    const [cuisineFilter, setCuisineFilter] = useState<string[]>();
    const [ingredientsFilter, setIngredientsFilter] = useState<string[]>();

    function setRecipeSearchResults(results: Meal[]) {
        setSearchResults(results);
    }

    return (
        <>
            <h1>Discover new recipes</h1>

            <SearchBar<Meal> searchService={MealSearchService} setResults={setRecipeSearchResults} />
            {/* <DropdownFilter options={} setFilter={setCategoriesFilter} /> */}
            {/* <DropdownFilter options={} setFilter={setCuisineFilter} /> */}
            {/* <DropdownFilter options={} setFilter={setIngredientsFilter} /> */}
            {/* <SearchResultsGrid /> */}
        </>
    )
}

export default RecipesPage;
