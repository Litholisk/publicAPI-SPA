import { useEffect, useState } from "react";
import DropdownFilter from "../components/DropdownFilter";
import SearchBar from "../components/SearchBar";
import { getAllAreas, getAllCategories, getAllIngredients } from "../DAOs/MealDAO";
import type { Meal } from "../model/Meal";
import mealSearchService from "../services/mealSearchService";

function RecipesPage () {
    const [searchResults, setSearchResults] = useState<Meal[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [cuisines, setCuisines] = useState<string[]>([]);
    const [ingredients, setIngredients] = useState<string[]>([]);

    const [categoriesFilter, setCategoriesFilter] = useState<string[]>([]);
    const [cuisineFilter, setCuisineFilter] = useState<string[]>([]);
    const [ingredientsFilter, setIngredientsFilter] = useState<string[]>([]);

    useEffect(() => {
        let ignore: boolean = false;

        Promise.allSettled([getAllCategories(), getAllAreas(), getAllIngredients()])
            .then(([categories, cuisines, ingredients]) => {
                if (ignore) return;
                if (categories.status == "fulfilled") 
                    setCategories(categories.value);
                if (cuisines.status == "fulfilled") 
                    setCuisines(cuisines.value);
                if (ingredients.status == "fulfilled") 
                    setIngredients(ingredients.value.map(i => i.strIngredient.replace(' ', '_').toLowerCase()));
            })
            .catch(err => console.error("Failed to load filter: ", err));

        return () => { ignore = true; };
    }, []);

    return (
        <>
            <h1>Discover new recipes</h1>

            <SearchBar<Meal> 
                searchService={mealSearchService} 
                setResults={setSearchResults} 
            />
            <DropdownFilter options={categories} setFilter={setCategoriesFilter} />
            <DropdownFilter options={cuisines} setFilter={setCuisineFilter} />
            <DropdownFilter options={ingredients} setFilter={setIngredientsFilter} />
            {/* <SearchResultsGrid /> */}
        </>
    )
}

export default RecipesPage;
