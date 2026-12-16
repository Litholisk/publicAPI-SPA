import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import type { Ingredient } from "../model/Ingredients";
import { getIngredients, updateQuantity, deleteIngredient } from "../services/inventoryService";
import AddIngredientForm from "../components/AddIngredientForm";
import IngredientCard from "../components/IngredientCard";



function KitchenPage() {
    const { user } = useAuth();

    const [ingredients, setIngredients] = useState<Ingredient[]>(() => user ? getIngredients(user.id) : []);
    
    const [error, setError] = useState("");
    
    const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);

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
            refreshInventory();
        } catch (error){
            setError(error instanceof Error ? error.message : "Failed to delete ingredient.");
        }
    }
    function handleEdit(ingredient: Ingredient){
        setError("");
        setEditingIngredient(ingredient);
    }
    function handleCancelEdit(){
        setEditingIngredient(null);
    }
    function handleIngredientSaved(){
        refreshInventory();
        setEditingIngredient(null);
    }

    return (
        <main className="kitchen-page">
            <div className="kitchen-header">
                <h1>My Kitchen</h1>
                <p>Manage your ingredients. Cook smarter.</p>
            </div>
            {user && (
                <AddIngredientForm userId={user.id} onIngredientAdded={refreshInventory}/>
            )}
            <div className="kitchen-summary">
                <h2>Total Ingredients</h2>
                <p>{ingredients.length}</p>
            </div>
            {error && (<p className="ingredient-error" role="alert">{error}</p>)}

            <section className="kitchen-inventory"><h2>Your Ingredients</h2>
                {ingredients.length === 0 ? (
                <p className="empty-inventory">Your kitchen is empty. Add an ingredient to get started.</p>
                ) : (
                <div className="ingredient-list">
                    {ingredients.map(ingredient => (<IngredientCard key={ingredient.id} ingredient={ingredient} onQuantityChange={handleQuantityChange} onDelete={handleDelete}/>))}
                 </div>
                )}

            </section>
        </main>
    );
}

export default KitchenPage;