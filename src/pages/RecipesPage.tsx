import { useState } from "react";
import DropdownFilter from "../components/DropdownFilter";
import SearchBar from "../components/SearchBar";
import { getAllAreas, getAllCategories, getAllIngredients } from "../DAOs/MealDAO";
import type { Ingredient } from "../model/Ingredient";
import type { Meal } from "../model/Meal";
import mealSearchService from "../services/mealSearchService";

function RecipesPage () {
    const [searchResults, setSearchResults] = useState<Meal[]>();
    const [categoriesFilter, setCategoriesFilter] = useState<string[]>();
    const [cuisineFilter, setCuisineFilter] = useState<string[]>();
    const [ingredientsFilter, setIngredientsFilter] = useState<Ingredient[]>();

    return (
        <>
            <h1>Discover new recipes</h1>

            <SearchBar<Meal> 
                searchService={mealSearchService} 
                setResults={setSearchResults} 
            />
            <DropdownFilter<string> options={getAllCategories()} setFilter={setCategoriesFilter} />
            <DropdownFilter<string> options={getAllAreas()} setFilter={setCuisineFilter} />
            <DropdownFilter<Ingredient> options={getAllIngredients()} setFilter={setIngredientsFilter} />
            {/* <SearchResultsGrid /> */}
        </>
    )
}

export default RecipesPage;
