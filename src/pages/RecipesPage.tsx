import { useState } from "react";
import DropdownFilter from "../components/DropdownFilter";
import MealDetailsPopup from "../components/MealDetailsPopup";
import Modal from "../components/Modal";
import SearchBar from "../components/SearchBar";
import SearchResultsGrid from "../components/SearchResultsGrid";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { useMealSearch } from "../hooks/useMealSearch";
import { type MealSearchCriteria } from "../model/MealSearchCriteria";
import "../styles/RecipesPage.css";

function RecipesPage () {
    const [searchCriteria, setSearchCriteria] = useState<MealSearchCriteria>({ query: "", categories: [], areas: [], ingredients: [] });
    const [selectedMealId, setSelectedMealId] = useState<number | null>(null);
    const { options } = useFilterOptions();
    const search = useMealSearch(searchCriteria);

    const deselect = () => setSelectedMealId(null);

    return (
        <main className="recipes-page">
            <h1>Discover new recipes</h1>

            <SearchBar setQuery={q => setSearchCriteria(c => ({ ...c, query: q }))} />
            <div className="recipes-filters">
                <DropdownFilter label="Categories" options={options.categories} onChange={selected => setSearchCriteria(c => ({ ...c, categories: selected}))} />
                <DropdownFilter label="Cuisines" options={options.areas} onChange={selected => setSearchCriteria(c => ({ ...c, areas: selected}))} />
                <DropdownFilter label="Ingredients" options={options.ingredients} onChange={selected => setSearchCriteria(c => ({ ...c, ingredients: selected}))} />
            </div>
            <SearchResultsGrid results={search.results} loading={search.loading} error={search.error} onSelect={setSelectedMealId} />
            
            {selectedMealId && <Modal onClose={deselect}><MealDetailsPopup mealId={selectedMealId} /></Modal>}
        </main>
    )
}

export default RecipesPage;
