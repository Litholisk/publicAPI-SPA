// @vitest-environment jsdom

import { describe, it, expect, beforeEach } from "vitest";

import {getIngredients,addIngredients,updateQuantity,editIngredient,deleteIngredient,getAvailableIngredients, getAvailableIngredientNames} from "./inventoryService";

const userId = "user-1";
const anotherUserId = "user-2";

beforeEach(() => {
    localStorage.clear();
});
describe("addIngredients", () => {

    it("should add a new ingredient", () => {
        const ingredient = addIngredients(
            userId,
            "Chicken",
            2,
            "lb",
            "Meat"
        );

        expect(ingredient.name).toBe("Chicken");
        expect(ingredient.quantity).toBe(2);
        expect(ingredient.unit).toBe("lb");
        expect(ingredient.category).toBe("Meat");
        expect(ingredient.userId).toBe(userId);
        expect(ingredient.id).toBeDefined();
    });

    it("should save the ingredient in localStorage", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].name).toBe("Chicken");
    });

    it("should merge duplicate ingredients", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(userId, "Chicken", 3, "lb", "Meat");

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].quantity).toBe(5);
    });

    it("should merge ingredient names regardless of case", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(userId, "chicken", 1, "lb", "Meat");

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].quantity).toBe(3);
    });

    it("should reject an empty ingredient name", () => {
        expect(() =>
            addIngredients(userId, "", 2, "lb", "Meat")
        ).toThrow("Ingredient name is required.");
    });

    it("should reject zero quantity", () => {
        expect(() =>
            addIngredients(userId, "Chicken", 0, "lb", "Meat")
        ).toThrow("Quantity must be greater than zero.");
    });

    it("should reject negative quantity", () => {
        expect(() =>
            addIngredients(userId, "Chicken", -2, "lb", "Meat")
        ).toThrow("Quantity must be greater than zero.");
    });

    it("should reject NaN quantity", () => {
        expect(() =>
            addIngredients(userId, "Chicken", NaN, "lb", "Meat")
        ).toThrow();
    });

    it("should reject infinite quantity", () => {
        expect(() =>
            addIngredients(userId, "Chicken", Infinity, "lb", "Meat")
        ).toThrow();
    });

    it("should accept decimal quantities", () => {
        const ingredient = addIngredients(
            userId, "Milk", 1.5, "L", "Dairy & Eggs"
        );

        expect(ingredient.quantity).toBe(1.5);
    });

});

describe("getIngredients", () => {

    it("should return an empty inventory for a new user", () => {
        expect(getIngredients(userId)).toEqual([]);
    });

    it("should return all ingredients belonging to a user", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(userId, "Rice", 3, "kg", "Grains");
        addIngredients(userId, "Apple", 5, "pcs", "Fruits");

        expect(getIngredients(userId)).toHaveLength(3);
    });

    it("should only return ingredients belonging to the specified user", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(anotherUserId, "Rice", 3, "kg", "Grains");

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].name).toBe("Chicken");
    });

    it("should not merge ingredients belonging to different users", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(anotherUserId, "Chicken", 5, "lb", "Meat");

        expect(getIngredients(userId)[0].quantity).toBe(2);
        expect(getIngredients(anotherUserId)[0].quantity).toBe(5);
    });

    it("should retrieve ingredients with zero quantity", () => {
        const ingredient = addIngredients(
            userId, "Milk", 1, "L", "Dairy & Eggs"
        );

        updateQuantity(userId, ingredient.id, -1);

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].quantity).toBe(0);
    });

});


describe("updateQuantity", () => {

    it("should increase ingredient quantity", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const updated = updateQuantity(
            userId, ingredient.id, 1
        );

        expect(updated.quantity).toBe(3);
    });

    it("should decrease ingredient quantity", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 5, "lb", "Meat"
        );

        const updated = updateQuantity(
            userId, ingredient.id, -2
        );

        expect(updated.quantity).toBe(3);
    });

    it("should allow quantity to reach zero", () => {
        const ingredient = addIngredients(
            userId, "Milk", 1, "L", "Dairy & Eggs"
        );

        const updated = updateQuantity(
            userId, ingredient.id, -1
        );

        expect(updated.quantity).toBe(0);
    });

    it("should prevent quantity from becoming negative", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            updateQuantity(userId, ingredient.id, -3)
        ).toThrow("Invalid quantity.");
    });

    it("should save the updated quantity", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        updateQuantity(userId, ingredient.id, 3);

        expect(getIngredients(userId)[0].quantity).toBe(5);
    });

    it("should reject an invalid ingredient ID", () => {
        expect(() =>
            updateQuantity(userId, "invalid-id", 1)
        ).toThrow("Ingredient not found.");
    });

    it("should prevent updating another user's ingredient", () => {
        const ingredient = addIngredients(
            anotherUserId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            updateQuantity(userId, ingredient.id, 1)
        ).toThrow("Ingredient not found.");

        expect(getIngredients(anotherUserId)[0].quantity).toBe(2);
    });

    it("should reject NaN quantity changes", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            updateQuantity(userId, ingredient.id, NaN)
        ).toThrow("Invalid quantity.");
    });

    it("should reject infinite quantity changes", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            updateQuantity(userId, ingredient.id, Infinity)
        ).toThrow("Invalid quantity.");
    });

    it("should allow restocking an out-of-stock ingredient", () => {
        const ingredient = addIngredients(
            userId, "Milk", 1, "L", "Dairy & Eggs"
        );

        updateQuantity(userId, ingredient.id, -1);

        const updated = updateQuantity(
            userId, ingredient.id, 2
        );

        expect(updated.quantity).toBe(2);
    });

});


describe("editIngredient", () => {

    it("should edit all ingredient information", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const updated = editIngredient(
            userId,
            ingredient.id,
            "Salmon",
            3,
            "kg",
            "Seafood"
        );

        expect(updated.name).toBe("Salmon");
        expect(updated.quantity).toBe(3);
        expect(updated.unit).toBe("kg");
        expect(updated.category).toBe("Seafood");
    });

    it("should preserve the original ingredient ID", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const updated = editIngredient(
            userId, ingredient.id, "Chicken Breast", 3, "lb", "Meat"
        );

        expect(updated.id).toBe(ingredient.id);
        expect(updated.userId).toBe(userId);
        expect(updated.createdAt).toBe(ingredient.createdAt);
    });

    it("should save edited ingredient information", () => {
        const ingredient = addIngredients(
            userId, "Apple", 5, "pcs", "Fruits"
        );

        editIngredient(
            userId, ingredient.id, "Green Apple", 8, "pcs", "Fruits"
        );

        const saved = getIngredients(userId)[0];

        expect(saved.name).toBe("Green Apple");
        expect(saved.quantity).toBe(8);
    });

    it("should trim whitespace from edited names", () => {
        const ingredient = addIngredients(
            userId, "Apple", 5, "pcs", "Fruits"
        );

        const updated = editIngredient(
            userId, ingredient.id, "  Green Apple  ", 5, "pcs", "Fruits"
        );

        expect(updated.name).toBe("Green Apple");
    });

    it("should allow editing quantity to zero", () => {
        const ingredient = addIngredients(
            userId, "Milk", 2, "L", "Dairy & Eggs"
        );

        const updated = editIngredient(
            userId, ingredient.id, "Milk", 0, "L", "Dairy & Eggs"
        );

        expect(updated.quantity).toBe(0);
    });

    it("should reject an empty ingredient name", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            editIngredient(
                userId, ingredient.id, "", 2, "lb", "Meat"
            )
        ).toThrow("Ingredient name is required.");
    });

    it("should reject negative quantities", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            editIngredient(
                userId, ingredient.id, "Chicken", -1, "lb", "Meat"
            )
        ).toThrow("Invalid quantity.");
    });

    it("should reject duplicate ingredients", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        addIngredients(userId, "Beef", 3, "lb", "Meat");

        expect(() =>
            editIngredient(
                userId, ingredient.id, "Beef", 2, "lb", "Meat"
            )
        ).toThrow("This ingredient already exists.");
    });

    it("should allow saving an ingredient without changing its name", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const updated = editIngredient(
            userId, ingredient.id, "Chicken", 5, "lb", "Meat"
        );

        expect(updated.quantity).toBe(5);
    });

    it("should reject an invalid ingredient ID", () => {
        expect(() =>
            editIngredient(
                userId, "invalid-id", "Chicken", 2, "lb", "Meat"
            )
        ).toThrow("Ingredient not found.");
    });

    it("should prevent editing another user's ingredient", () => {
        const ingredient = addIngredients(
            anotherUserId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            editIngredient(
                userId, ingredient.id, "Beef", 3, "lb", "Meat"
            )
        ).toThrow("Ingredient not found.");
    });

    it("should reject NaN quantity", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            editIngredient(
                userId, ingredient.id, "Chicken", NaN, "lb", "Meat"
            )
        ).toThrow("Invalid quantity.");
    });

    it("should reject infinite quantity", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        expect(() =>
            editIngredient(
                userId, ingredient.id, "Chicken", Infinity, "lb", "Meat"
            )
        ).toThrow("Invalid quantity.");
    });

});


describe("deleteIngredient", () => {

    it("should delete an existing ingredient", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        deleteIngredient(userId, ingredient.id);

        expect(getIngredients(userId)).toHaveLength(0);
    });

    it("should only delete the selected ingredient", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        addIngredients(userId, "Rice", 3, "kg", "Grains");

        deleteIngredient(userId, ingredient.id);

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].name).toBe("Rice");
    });

    it("should prevent deleting another user's ingredient", () => {
        const ingredient = addIngredients(
            anotherUserId, "Chicken", 2, "lb", "Meat"
        );

        deleteIngredient(userId, ingredient.id);

        expect(getIngredients(anotherUserId)).toHaveLength(1);
    });

    it("should handle an invalid ingredient ID", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        deleteIngredient(userId, "invalid-id");

        expect(getIngredients(userId)).toHaveLength(1);
    });

    it("should delete an out-of-stock ingredient", () => {
        const ingredient = addIngredients(
            userId, "Milk", 1, "L", "Dairy & Eggs"
        );

        updateQuantity(userId, ingredient.id, -1);

        deleteIngredient(userId, ingredient.id);

        expect(getIngredients(userId)).toHaveLength(0);
    });

});
describe("getAvailableIngredients", () => {

    it("should return only ingredients that are in stock", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        const tomato = addIngredients(
            userId, "Tomato", 1, "pcs", "Vegetables"
        );

        updateQuantity(userId, tomato.id, -1);

        const result = getAvailableIngredients(userId);

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Chicken");
    });

    it("should return an empty array for an empty inventory", () => {
        expect(getAvailableIngredients(userId)).toEqual([]);
    });

    it("should return an empty array when all ingredients are out of stock", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 1, "lb", "Meat"
        );

        updateQuantity(userId, ingredient.id, -1);

        expect(getAvailableIngredients(userId)).toEqual([]);
    });

    it("should only return ingredients belonging to the current user", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        addIngredients(
            anotherUserId, "Salmon", 3, "lb", "Seafood"
        );

        const result = getAvailableIngredients(userId);

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Chicken");
    });

    it("should include ingredients with fractional quantities", () => {
        addIngredients(userId, "Milk", 0.5, "L", "Dairy & Eggs");

        const result = getAvailableIngredients(userId);

        expect(result).toHaveLength(1);
        expect(result[0].quantity).toBe(0.5);
    });

});

describe("getAvailableIngredientNames", () => {

    it("should return available ingredient names", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        addIngredients(
            userId, "Tomato", 5, "pcs", "Vegetables"
        );

        expect(getAvailableIngredientNames(userId)).toEqual([
            "chicken",
            "tomato"
        ]);
    });

    it("should normalize ingredient names to lowercase", () => {
        addIngredients(userId, "CHICKEN", 2, "lb", "Meat");

        expect(getAvailableIngredientNames(userId)).toEqual([
            "chicken"
        ]);
    });

    it("should remove whitespace from ingredient names", () => {
        addIngredients(userId, "  Chicken  ", 2, "lb", "Meat");

        expect(getAvailableIngredientNames(userId)).toEqual([
            "chicken"
        ]);
    });

    it("should remove duplicate names with different units", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(userId, "chicken", 500, "g", "Meat");

        expect(getAvailableIngredientNames(userId)).toEqual([
            "chicken"
        ]);
    });

    it("should exclude out-of-stock ingredient names", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        updateQuantity(userId, ingredient.id, -2);

        addIngredients(
            userId, "Tomato", 5, "pcs", "Vegetables"
        );

        expect(getAvailableIngredientNames(userId)).toEqual([
            "tomato"
        ]);
    });

    it("should not include another user's ingredient names", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        addIngredients(
            anotherUserId, "Apple", 3, "pcs", "Fruits"
        );

        expect(getAvailableIngredientNames(userId)).toEqual([
            "chicken"
        ]);
    });

    it("should return an empty array when no ingredients are available", () => {
        expect(getAvailableIngredientNames(userId)).toEqual([]);
    });

});