// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

import AddIngredientForm from "./AddIngredientForm";
import { addIngredients, getIngredients } from "../services/inventoryService";

const userId = "user-1";

beforeEach(() => {
    localStorage.clear();
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

describe("AddIngredientForm", () => {

    it("should render the add ingredient form", () => {
        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
            />
        );

        expect(
            screen.getByRole("heading", { name: "Add Ingredient" })
        ).toBeTruthy();

        expect(screen.getByLabelText(/name/i)).toBeTruthy();
        expect(screen.getByLabelText(/quantity/i)).toBeTruthy();
        expect(screen.getByLabelText(/unit/i)).toBeTruthy();
        expect(screen.getByLabelText(/category/i)).toBeTruthy();

        expect(
            screen.getByRole("button", { name: "Add Ingredient" })
        ).toBeTruthy();
    });

    it("should display default form values", () => {
        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
            />
        );

        expect(
            (screen.getByLabelText(/name/i) as HTMLInputElement).value
        ).toBe("");

        expect(
            (screen.getByLabelText(/quantity/i) as HTMLInputElement).value
        ).toBe("1");

        expect(
            (screen.getByLabelText(/unit/i) as HTMLSelectElement).value
        ).toBe("pcs");

        expect(
            (screen.getByLabelText(/category/i) as HTMLSelectElement).value
        ).toBe("Other");
    });

    it("should add a new ingredient successfully", () => {
        const onIngredientAdded = vi.fn();

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={onIngredientAdded}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "Chicken" }
        });

        fireEvent.change(screen.getByLabelText(/quantity/i), {
            target: { value: "2" }
        });

        fireEvent.change(screen.getByLabelText(/unit/i), {
            target: { value: "lb" }
        });

        fireEvent.change(screen.getByLabelText(/category/i), {
            target: { value: "Meat" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Add Ingredient" })
        );

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].name).toBe("Chicken");
        expect(ingredients[0].quantity).toBe(2);
        expect(ingredients[0].unit).toBe("lb");
        expect(ingredients[0].category).toBe("Meat");

        expect(onIngredientAdded).toHaveBeenCalledTimes(1);
    });

    it("should reset the form after adding an ingredient", () => {
        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "Apple" }
        });

        fireEvent.change(screen.getByLabelText(/quantity/i), {
            target: { value: "5" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Add Ingredient" })
        );

        expect(
            (screen.getByLabelText(/name/i) as HTMLInputElement).value
        ).toBe("");

        expect(
            (screen.getByLabelText(/quantity/i) as HTMLInputElement).value
        ).toBe("1");
    });

    it("should reject whitespace-only ingredient names", () => {
        const onIngredientAdded = vi.fn();

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={onIngredientAdded}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "   " }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Add Ingredient" })
        );

        expect(screen.getByRole("alert").textContent)
            .toContain("Ingredient name is required.");

        expect(getIngredients(userId)).toHaveLength(0);
        expect(onIngredientAdded).not.toHaveBeenCalled();
    });

    it("should display existing ingredient values in edit mode", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
                editingIngredient={ingredient}
                onCancel={vi.fn()}
            />
        );

        expect(
            screen.getByRole("heading", { name: "Edit Ingredient" })
        ).toBeTruthy();

        expect(
            (screen.getByLabelText(/name/i) as HTMLInputElement).value
        ).toBe("Chicken");

        expect(
            (screen.getByLabelText(/quantity/i) as HTMLInputElement).value
        ).toBe("2");

        expect(
            (screen.getByLabelText(/unit/i) as HTMLSelectElement).value
        ).toBe("lb");

        expect(
            (screen.getByLabelText(/category/i) as HTMLSelectElement).value
        ).toBe("Meat");
    });

    it("should save edited ingredient information", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const onIngredientAdded = vi.fn();

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={onIngredientAdded}
                editingIngredient={ingredient}
                onCancel={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "Chicken Breast" }
        });

        fireEvent.change(screen.getByLabelText(/quantity/i), {
            target: { value: "5" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Save Changes" })
        );

        const ingredients = getIngredients(userId);

        expect(ingredients).toHaveLength(1);
        expect(ingredients[0].id).toBe(ingredient.id);
        expect(ingredients[0].name).toBe("Chicken Breast");
        expect(ingredients[0].quantity).toBe(5);

        expect(onIngredientAdded).toHaveBeenCalledTimes(1);
    });

    it("should allow editing an ingredient quantity to zero", () => {
        const ingredient = addIngredients(
            userId, "Milk", 2, "L", "Dairy & Eggs"
        );

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
                editingIngredient={ingredient}
                onCancel={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/quantity/i), {
            target: { value: "0" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Save Changes" })
        );

        expect(getIngredients(userId)[0].quantity).toBe(0);
    });

    it("should call onCancel without saving changes", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        const onCancel = vi.fn();
        const onIngredientAdded = vi.fn();

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={onIngredientAdded}
                editingIngredient={ingredient}
                onCancel={onCancel}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "Beef" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: /cancel/i })
        );

        expect(onCancel).toHaveBeenCalledTimes(1);
        expect(onIngredientAdded).not.toHaveBeenCalled();
        expect(getIngredients(userId)[0].name).toBe("Chicken");
    });

    it("should not display the cancel button in add mode", () => {
        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={vi.fn()}
            />
        );

        expect(
            screen.queryByRole("button", { name: /cancel/i })
        ).toBeNull();
    });

    it("should display an error when editing creates a duplicate", () => {
        const ingredient = addIngredients(
            userId, "Chicken", 2, "lb", "Meat"
        );

        addIngredients(userId, "Beef", 3, "lb", "Meat");

        const onIngredientAdded = vi.fn();

        render(
            <AddIngredientForm
                userId={userId}
                onIngredientAdded={onIngredientAdded}
                editingIngredient={ingredient}
                onCancel={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: "Beef" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Save Changes" })
        );

        expect(screen.getByRole("alert").textContent)
            .toContain("This ingredient already exists.");

        expect(onIngredientAdded).not.toHaveBeenCalled();
        expect(getIngredients(userId)).toHaveLength(2);
    });

});