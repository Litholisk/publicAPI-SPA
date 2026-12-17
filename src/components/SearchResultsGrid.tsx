import type { MealSummary } from "../model/MealSummary";
import "../styles/SearchResultsGrid.css";
import MealSummaryCard from "./MealSummaryCard";

interface SearchGridProps {
    results: MealSummary[];
    loading: boolean;
    error: string | null;
    onSelect: (mealId: number) => void;
}

function SearchResultsGrid({ results, loading, error, onSelect }: SearchGridProps) {
    if (error) {
        return <p className="search-results-status search-results-error">{error}</p>;
    }

    if (loading) {
        return <p className="search-results-status">Loading recipes...</p>;
    }

    if (results.length === 0) {
        return (
            <p className="search-results-status">
                No recipes to show. Try a search term or select some filters.
            </p>
        );
    }

    return (
        <section className="search-results-grid">
            {results.map(meal => (
                <MealSummaryCard key={meal.idMeal} meal={meal} onClick={() => onSelect(meal.idMeal)} />
            ))}
        </section>
    );
}

export default SearchResultsGrid;
