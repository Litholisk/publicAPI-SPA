import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import type { Ingredient, IngredientCategory } from "../model/Ingredients";
import { getIngredients, updateQuantity, deleteIngredient } from "../services/inventoryService";
import AddIngredientForm from "../components/AddIngredientForm";
import IngredientCard from "../components/IngredientCard";
import "../styles/KitchenPage.css";
import {Link} from "react-router-dom";

const categories: IngredientCategory[] = [
    "Vegetables",
    "Fruits",
    "Meat",
    "Seafood",
    "Dairy & Eggs",
    "Grains",
    "Spices",
    "Beverages",
    "Other"
];

function KitchenPage() {
    const { user } = useAuth();

    const [ingredients, setIngredients] = useState<Ingredient[]>(() => user ? getIngredients(user.id) : []);
    
    const [error, setError] = useState("");
    
    const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);

    const [searchTerm, setSearchTerm] = useState("");

    const [selectedCategory, setSelectedCategory] = useState<IngredientCategory | "All">("All");

    function refreshInventory() {
        if (user) {
            setIngredients(getIngredients(user.id));
        }
    }

    function handleQuantityChange(id: string, change: number){
        if(!user) return;
        setError("");

        try{
            updateQuantity(user.id, id, change);
            refreshInventory();
        } catch(error){
            setError(error instanceof Error ? error.message : "Failed to update Quantity.");
        }
    }

    function handleDelete(id: string){
        if(!user) return;
        setError("");

        const confirmed = window.confirm("Are you sure that you want to delete this ingredient?");

        if(!confirmed) return;

        try{
            deleteIngredient(user.id, id);
            if(editingIngredient?.id === id){
                setEditingIngredient(null);
            }
            refreshInventory();
        } catch (error){
            setError(error instanceof Error ? error.message : "Failed to delete ingredient.");
        }
    }
    function handleEdit(ingredient: Ingredient){
        setError("");
        setEditingIngredient(ingredient);

        document.getElementById("ingredient-form")?.scrollIntoView({behavior: "smooth", block: "start"});
    }
    function handleCancelEdit(){
        setEditingIngredient(null);
    }
    function handleIngredientSaved(){
        refreshInventory();
        setEditingIngredient(null);
    }
    const filteredIngredients = ingredients.filter(ingredient => {
        const matchesSearch = ingredient.name.toLowerCase().includes(searchTerm.trim().toLowerCase());

        const matchesCategory = selectedCategory === "All" || ingredient.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
    const totalIngredients = ingredients.length;

    const inStockIngredients = ingredients.filter(ingredient => ingredient.quantity > 0).length;

    const outOfStockIngredients = ingredients.filter(ingredient => ingredient.quantity === 0).length;

    const totalCategories = new Set(ingredients.map(ingredient => ingredient.category)).size;

    return (
        <main className="kitchen-page">
            <div className="kitchen-header">
                <div>
                    <h1>My Kitchen</h1>
                    <p>Manage your ingredients. Cook smarter.</p>
                </div>
                <Link to="/recommendations" className="find-recipes-button">Find Recipes</Link>
            </div>
            {user && (
                <AddIngredientForm key={editingIngredient?.id ?? "add"} userId={user.id} 
                                        onIngredientAdded={handleIngredientSaved} 
                                        editingIngredient= {editingIngredient ?? undefined} 
                                        onCancel={handleCancelEdit}/>
            )}
            <div className="kitchen-summary">
                <div className="summary-card total-card">
                    <h3>Total Ingredients</h3>
                     <p>{totalIngredients}</p>
                 </div>

                <div className="summary-card in-stock-card">
                    <h3>In Stock</h3>
                     <p>{inStockIngredients}</p>
                 </div>

                <div className="summary-card out-of-stock-card">
                    <h3>Out of Stock</h3>
                    <p>{outOfStockIngredients}</p>
                </div>

                <div className="summary-card category-card">
                    <h3>Categories</h3>
                    <p>{totalCategories}</p>
                </div>
            </div>

            {error && (<p className="ingredient-error" role="alert">{error}</p>)}

            <section className="kitchen-inventory"><h2>Your Ingredients</h2>
                <div className="inventory-filters">
                    <input type="search"className="ingredient-search"placeholder="Search ingredients..."aria-label="Search ingredients"
                        value={searchTerm}onChange={event => setSearchTerm(event.target.value)}/>
                    <select className="category-filter"aria-label="Filter by category"
                        value={selectedCategory}onChange={event =>setSelectedCategory(event.target.value as IngredientCategory | "All")} >
                     <option value="All">All Categories</option> 
                        {categories.map(category => (<option key={category} value={category}>{category}</option>))}
                    </select>

                    <button type="button"className="clear-filters-button"onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("All");
                     }}>Clear Filters</button>
                </div>
                <p className="inventory-result-count">Showing {filteredIngredients.length} of {ingredients.length} ingredients</p>

                {filteredIngredients.length === 0 ? (
                <p className="empty-inventory">{ingredients.length === 0 ? "Your kitchen is empty. Add an ingredient to get started." : "No ingredients match your search."}</p>
                ) : (
                <div className="ingredient-list">
                    {filteredIngredients.map(ingredient => (<IngredientCard key={ingredient.id} ingredient={ingredient} 
                                onQuantityChange={handleQuantityChange} onDelete={handleDelete} onEdit={handleEdit}/>))}
                 </div>
                )}

            </section>
        </main>
    );
}

export default KitchenPage;