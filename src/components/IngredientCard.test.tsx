// @vitest-environment jsdom

import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

import IngredientCard from "./IngredientCard";
import type { Ingredient } from "../model/Ingredients";

const sampleIngredient: Ingredient = {
    id: "ingredient-1",
    userId: "user-1",
    name: "Chicken",
    quantity: 2,
    unit: "lb",
    category: "Meat",
    createdAt: "2026-12-16T10:00:00.000Z",
    updatedAt: "2026-12-16T10:00:00.000Z"
};

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

function renderIngredientCard(
    ingredient: Ingredient = sampleIngredient
) {
    const onQuantityChange = vi.fn();
    const onDelete = vi.fn();
    const onEdit = vi.fn();

    render(
        <IngredientCard
            ingredient={ingredient}
            onQuantityChange={onQuantityChange}
            onDelete={onDelete}
            onEdit={onEdit}
        />
    );

    return {
        onQuantityChange,
        onDelete,
        onEdit
    };
}

describe("IngredientCard", () => {

    it("should display the ingredient name", () => {
        renderIngredientCard();

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();
    });

    it("should display the ingredient category", () => {
        renderIngredientCard();

        expect(screen.getByText("Meat")).toBeTruthy();
    });

    it("should display the ingredient quantity and unit", () => {
        renderIngredientCard();

        expect(screen.getByText("2 lb")).toBeTruthy();
    });

    it("should display increase and decrease buttons", () => {
        renderIngredientCard();

        expect(
            screen.getByRole("button", {
                name: /increase chicken quantity/i
            })
        ).toBeTruthy();

        expect(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        ).toBeTruthy();
    });

    it("should call onQuantityChange when increasing quantity", () => {
        const { onQuantityChange } = renderIngredientCard();

        fireEvent.click(
            screen.getByRole("button", {
                name: /increase chicken quantity/i
            })
        );

        expect(onQuantityChange).toHaveBeenCalledTimes(1);

        expect(onQuantityChange).toHaveBeenCalledWith(
            sampleIngredient.id,
            1
        );
    });

    it("should call onQuantityChange when decreasing quantity", () => {
        const { onQuantityChange } = renderIngredientCard();

        fireEvent.click(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        );

        expect(onQuantityChange).toHaveBeenCalledTimes(1);

        expect(onQuantityChange).toHaveBeenCalledWith(
            sampleIngredient.id,
            -1
        );
    });

    it("should prevent decreasing a decimal quantity below zero", () => {
        const ingredient: Ingredient = {
            ...sampleIngredient,
            quantity: 0.5
        };

        const { onQuantityChange } = renderIngredientCard(ingredient);

        fireEvent.click(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        );

        expect(onQuantityChange).toHaveBeenCalledWith(
            ingredient.id,
            -0.5
        );
    });

    it("should display an out-of-stock indicator at zero quantity", () => {
        const ingredient: Ingredient = {
            ...sampleIngredient,
            quantity: 0
        };

        renderIngredientCard(ingredient);

        expect(
            screen.getByText(/out of stock/i)
        ).toBeTruthy();
    });

    it("should not display out-of-stock for available ingredients", () => {
        renderIngredientCard();

        expect(
            screen.queryByText(/out of stock/i)
        ).toBeNull();
    });

    it("should disable the decrease button at zero quantity", () => {
        const ingredient: Ingredient = {
            ...sampleIngredient,
            quantity: 0
        };

        renderIngredientCard(ingredient);

        const decreaseButton = screen.getByRole("button", {
            name: /decrease chicken quantity/i
        }) as HTMLButtonElement;

        expect(decreaseButton.disabled).toBe(true);
    });

    it("should not call onQuantityChange when decrease is disabled", () => {
        const ingredient: Ingredient = {
            ...sampleIngredient,
            quantity: 0
        };

        const { onQuantityChange } = renderIngredientCard(ingredient);

        fireEvent.click(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        );

        expect(onQuantityChange).not.toHaveBeenCalled();
    });

    it("should allow increasing an out-of-stock ingredient", () => {
        const ingredient: Ingredient = {
            ...sampleIngredient,
            quantity: 0
        };

        const { onQuantityChange } = renderIngredientCard(ingredient);

        fireEvent.click(
            screen.getByRole("button", {
                name: /increase chicken quantity/i
            })
        );

        expect(onQuantityChange).toHaveBeenCalledWith(
            ingredient.id,
            1
        );
    });

    it("should display the Edit button", () => {
        renderIngredientCard();

        expect(
            screen.getByRole("button", { name: /edit/i })
        ).toBeTruthy();
    });

    it("should call onEdit with the selected ingredient", () => {
        const { onEdit } = renderIngredientCard();

        fireEvent.click(
            screen.getByRole("button", { name: /edit/i })
        );

        expect(onEdit).toHaveBeenCalledTimes(1);
        expect(onEdit).toHaveBeenCalledWith(sampleIngredient);
    });

    it("should display the Delete button", () => {
        renderIngredientCard();

        expect(
            screen.getByRole("button", { name: /delete/i })
        ).toBeTruthy();
    });

    it("should call onDelete with the ingredient ID", () => {
        const { onDelete } = renderIngredientCard();

        fireEvent.click(
            screen.getByRole("button", { name: /delete/i })
        );

        expect(onDelete).toHaveBeenCalledTimes(1);

        expect(onDelete).toHaveBeenCalledWith(
            sampleIngredient.id
        );
    });

});