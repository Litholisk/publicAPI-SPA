// @vitest-environment jsdom

import {describe,it,expect,beforeEach,afterEach,vi} from "vitest";
import {render,screen,fireEvent,cleanup,within} from "@testing-library/react";
import KitchenPage from "./KitchenPage";
import {addIngredients,getIngredients} from "../services/inventoryService";
import {MemoryRouter} from "react-router-dom";

// Mock the authenticated user

vi.mock("../hooks/useAuth", () => ({
    useAuth: () => ({
        user: {
            id: "user-1",
            fullName: "Test User",
            email: "test@example.com"
        },
        isAuthenticated: true,
        login: vi.fn(),
        logout: vi.fn()
    })
}));

const userId = "user-1";
const anotherUserId = "user-2";

beforeEach(() => {
    localStorage.clear();

    // jsdom does not implement scrollIntoView
    vi.stubGlobal("scrollTo", vi.fn());

    Object.defineProperty(
        HTMLElement.prototype,
        "scrollIntoView",
        {
            configurable: true,
            writable: true,
            value: vi.fn()
        }
    );
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

// Helper function to create sample inventory

function seedInventory() {
    addIngredients(userId, "Chicken", 2, "lb", "Meat");
    addIngredients(userId, "Tomato", 5, "pcs", "Vegetables");
    addIngredients(userId, "Apple", 4, "pcs", "Fruits");
}

// Helper function to find an ingredient card

function getIngredientCard(name: string) {
    const heading = screen.getByRole("heading", { name });

    const card = heading.closest("article");

    if (!card) {
        throw new Error(`Ingredient card not found: ${name}`);
    }

    return within(card);
}

// Helper function to verify dashboard values

function expectSummaryValue(
    heading: string,
    expectedValue: number
) {
    const summaryHeading = screen.getByRole("heading", {
        name: heading,
        exact: true
    });

    const summaryCard = summaryHeading.parentElement;

    if (!summaryCard) {
        throw new Error("Summary card not found.");
    }

    expect(
        within(summaryCard).getByText(String(expectedValue), {
            exact: true
        })
    ).toBeTruthy();
}
function renderKitchenPage() {
    return render(
        <MemoryRouter>
            <KitchenPage />
        </MemoryRouter>
    );
}

describe("KitchenPage", () => {

    it("should render the My Kitchen page", () => {
        renderKitchenPage();

        expect(
            screen.getByRole("heading", { name: "My Kitchen" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Your Ingredients" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Add Ingredient" })
        ).toBeTruthy();
    });

    it("should display an empty inventory message", () => {
        renderKitchenPage();

        expect(
            screen.getByText(
                "Your kitchen is empty. Add an ingredient to get started."
            )
        ).toBeTruthy();
    });

    it("should display existing ingredients", () => {
        seedInventory();

        renderKitchenPage();

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Tomato" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Apple" })
        ).toBeTruthy();
    });

    it("should add an ingredient and refresh the inventory", () => {
        renderKitchenPage();

        fireEvent.change(screen.getByLabelText(/ingredient name/i), {
            target: { value: "Chicken" }
        });

        fireEvent.change(screen.getByLabelText(/^quantity$/i), {
            target: { value: "2" }
        });

        fireEvent.change(screen.getByLabelText(/^unit$/i), {
            target: { value: "lb" }
        });

        fireEvent.change(screen.getByLabelText(/^category$/i), {
            target: { value: "Meat" }
        });

        fireEvent.click(
            screen.getByRole("button", {
                name: "Add Ingredient",
                exact: true
            })
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(getIngredients(userId)).toHaveLength(1);
        expectSummaryValue("Total Ingredients", 1);
    });

    it("should increase ingredient quantity", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.click(
            screen.getByRole("button", {
                name: /increase chicken quantity/i
            })
        );

        expect(
            getIngredientCard("Chicken").getByText("3 lb")
        ).toBeTruthy();

        expect(
            getIngredients(userId).find(
                ingredient => ingredient.name === "Chicken"
            )?.quantity
        ).toBe(3);
    });

    it("should decrease ingredient quantity", () => {
        seedInventory();

       renderKitchenPage();

        fireEvent.click(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        );

        expect(
            getIngredientCard("Chicken").getByText("1 lb")
        ).toBeTruthy();
    });

    it("should display out-of-stock when quantity reaches zero", () => {
        addIngredients(userId, "Chicken", 1, "lb", "Meat");

        renderKitchenPage();

        fireEvent.click(
            screen.getByRole("button", {
                name: /decrease chicken quantity/i
            })
        );

        expect(
            getIngredientCard("Chicken").getByText(/out of stock/i)
        ).toBeTruthy();

        expectSummaryValue("In Stock", 0);
        expectSummaryValue("Out of Stock", 1);
    });

    it("should open the edit ingredient form", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.click(
            getIngredientCard("Chicken").getByRole("button", {
                name: /edit/i
            })
        );

        expect(
            screen.getByRole("heading", { name: "Edit Ingredient" })
        ).toBeTruthy();

        expect(
            (screen.getByLabelText(/ingredient name/i) as HTMLInputElement)
                .value
        ).toBe("Chicken");
    });

    it("should save edited ingredients and refresh the inventory", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.click(
            getIngredientCard("Chicken").getByRole("button", {
                name: /edit/i
            })
        );

        fireEvent.change(screen.getByLabelText(/ingredient name/i), {
            target: { value: "Chicken Breast" }
        });

        fireEvent.change(screen.getByLabelText(/^quantity$/i), {
            target: { value: "5" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Save Changes" })
        );

        expect(
            screen.getByRole("heading", { name: "Chicken Breast" })
        ).toBeTruthy();

        expect(
            screen.queryByRole("heading", {
                name: "Chicken",
                exact: true
            })
        ).toBeNull();

        expect(
            getIngredientCard("Chicken Breast").getByText("5 lb")
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Add Ingredient" })
        ).toBeTruthy();
    });

    it("should cancel editing without changing the ingredient", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.click(
            getIngredientCard("Chicken").getByRole("button", {
                name: /edit/i
            })
        );

        fireEvent.change(screen.getByLabelText(/ingredient name/i), {
            target: { value: "Beef" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: /cancel/i })
        );

        expect(
            screen.getByRole("heading", { name: "Add Ingredient" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.queryByRole("heading", { name: "Beef" })
        ).toBeNull();
    });

    it("should delete an ingredient after confirmation", () => {
        seedInventory();

        vi.spyOn(window, "confirm").mockReturnValue(true);

        renderKitchenPage();

        fireEvent.click(
            getIngredientCard("Chicken").getByRole("button", {
                name: /delete/i
            })
        );

        expect(
            screen.queryByRole("heading", { name: "Chicken" })
        ).toBeNull();

        expect(getIngredients(userId)).toHaveLength(2);
        expectSummaryValue("Total Ingredients", 2);
    });

    it("should not delete an ingredient when confirmation is cancelled", () => {
        seedInventory();

        vi.spyOn(window, "confirm").mockReturnValue(false);

        renderKitchenPage();

        fireEvent.click(
            getIngredientCard("Chicken").getByRole("button", {
                name: /delete/i
            })
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(getIngredients(userId)).toHaveLength(3);
    });

    it("should search ingredients by name", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByRole("searchbox", {
                name: /search ingredients/i
            }),
            {
                target: { value: "Chicken" }
            }
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.queryByRole("heading", { name: "Apple" })
        ).toBeNull();

        expect(
            screen.queryByRole("heading", { name: "Tomato" })
        ).toBeNull();
    });

    it("should perform case-insensitive searches", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByRole("searchbox", {
                name: /search ingredients/i
            }),
            {
                target: { value: "CHICKEN" }
            }
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();
    });

    it("should display a message when no ingredients match", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByRole("searchbox", {
                name: /search ingredients/i
            }),
            {
                target: { value: "Banana" }
            }
        );

        expect(
            screen.getByText("No ingredients match your search.")
        ).toBeTruthy();
    });

    it("should filter ingredients by category", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByLabelText("Filter by category"),
            {
                target: { value: "Meat" }
            }
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.queryByRole("heading", { name: "Apple" })
        ).toBeNull();

        expect(
            screen.queryByRole("heading", { name: "Tomato" })
        ).toBeNull();
    });

    it("should combine search and category filters", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByRole("searchbox", {
                name: /search ingredients/i
            }),
            {
                target: { value: "Chicken" }
            }
        );

        fireEvent.change(
            screen.getByLabelText("Filter by category"),
            {
                target: { value: "Fruits" }
            }
        );

        expect(
            screen.getByText("No ingredients match your search.")
        ).toBeTruthy();
    });

    it("should clear search and category filters", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByRole("searchbox", {
                name: /search ingredients/i
            }),
            {
                target: { value: "Chicken" }
            }
        );

        fireEvent.change(
            screen.getByLabelText("Filter by category"),
            {
                target: { value: "Meat" }
            }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Clear Filters" })
        );

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Tomato" })
        ).toBeTruthy();

        expect(
            screen.getByRole("heading", { name: "Apple" })
        ).toBeTruthy();

        expect(
            (screen.getByRole("searchbox") as HTMLInputElement).value
        ).toBe("");

        expect(
            (screen.getByLabelText("Filter by category") as HTMLSelectElement)
                .value
        ).toBe("All");
    });

    it("should display the correct filtered result count", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByLabelText("Filter by category"),
            {
                target: { value: "Meat" }
            }
        );

        expect(
            screen.getByText("Showing 1 of 3 ingredients")
        ).toBeTruthy();
    });

    it("should display zero values for an empty inventory", () => {
        renderKitchenPage();

        expectSummaryValue("Total Ingredients", 0);
        expectSummaryValue("In Stock", 0);
        expectSummaryValue("Out of Stock", 0);
        expectSummaryValue("Categories", 0);
    });

    it("should display the correct summary values", () => {
        seedInventory();

        renderKitchenPage();

        expectSummaryValue("Total Ingredients", 3);
        expectSummaryValue("In Stock", 3);
        expectSummaryValue("Out of Stock", 0);
        expectSummaryValue("Categories", 3);
    });

    it("should count unique categories", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");
        addIngredients(userId, "Beef", 3, "lb", "Meat");
        addIngredients(userId, "Apple", 4, "pcs", "Fruits");

        renderKitchenPage();

        expectSummaryValue("Total Ingredients", 3);
        expectSummaryValue("Categories", 2);
    });

    it("should keep dashboard totals unchanged when filtering", () => {
        seedInventory();

        renderKitchenPage();

        fireEvent.change(
            screen.getByLabelText("Filter by category"),
            {
                target: { value: "Meat" }
            }
        );

        expectSummaryValue("Total Ingredients", 3);
        expectSummaryValue("In Stock", 3);
        expectSummaryValue("Categories", 3);

        expect(
            screen.getByText("Showing 1 of 3 ingredients")
        ).toBeTruthy();
    });

    it("should only display the logged-in user's ingredients", () => {
        addIngredients(userId, "Chicken", 2, "lb", "Meat");

        addIngredients(
            anotherUserId,
            "Salmon",
            3,
            "lb",
            "Seafood"
        );

        renderKitchenPage();

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expect(
            screen.queryByRole("heading", { name: "Salmon" })
        ).toBeNull();

        expectSummaryValue("Total Ingredients", 1);
    });


    it("should retain inventory after the page is remounted", () => {
        seedInventory();

        const { unmount } = renderKitchenPage();

        unmount();

        renderKitchenPage();

        expect(
            screen.getByRole("heading", { name: "Chicken" })
        ).toBeTruthy();

        expectSummaryValue("Total Ingredients", 3);
    });
    
    it("should provide a link to recipe recommendations", () => {
    renderKitchenPage();

    const link = screen.getByRole("link", {
        name: "Find Recipes"
    });

    expect(link.getAttribute("href")).toBe("/recommendations");
    });

});