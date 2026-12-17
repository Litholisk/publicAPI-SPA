import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { saveMealToFavs, removeMealFromFavs } from "./favoriteMealService.ts";
import { getUsers, saveUsers, saveSession } from "./authService.ts";
import { getMealsByName } from "../DAOs/MealDAO.tsx";
import type { StoredUser } from "../model/User";

// Only the DAO (network) is mocked. authService is real, so persistence is really tested.
vi.mock("../DAOs/MealDAO.tsx", () => ({ getMealsByName: vi.fn() }));

const mockGetMealByName = vi.mocked(getMealsByName);

// In-memory stand-in for localStorage / sessionStorage
function createStorage() {
    const store = new Map<string, string>();
    return {
        getItem: vi.fn((key: string) => store.get(key) ?? null),
        setItem: vi.fn((key: string, value: string) => { store.set(key, value); }),
        removeItem: vi.fn((key: string) => { store.delete(key); }),
    };
}

function makeUser(overrides: Partial<StoredUser> = {}): StoredUser {
    return {
        id: "user-1",
        fullName: "Test User",
        email: "test@example.com",
        passwordHash: "hash",
        favoriteMeals: [],
        ...overrides,
    };
}

function mealResults(...ids: number[]) {
    return ids.map(idMeal => ({ idMeal })) as unknown as Awaited<ReturnType<typeof getMealsByName>>;
}

function logIn(user: StoredUser) {
    saveSession({ id: user.id, fullName: user.fullName, email: user.email });
}

const favoritesOf = (id: string) => getUsers().find(u => u.id === id)?.favoriteMeals;

describe("saveMealToFavs", () => {
    let local: ReturnType<typeof createStorage>;

    beforeEach(() => {
        local = createStorage();
        vi.stubGlobal("localStorage", local);
        vi.stubGlobal("sessionStorage", createStorage());
        mockGetMealByName.mockReset();
        mockGetMealByName.mockResolvedValue(mealResults(52772));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    // Seeds users, logs in the first one, and clears the write history
    function arrange(...users: StoredUser[]) {
        saveUsers(users);
        logIn(users[0]);
        local.setItem.mockClear();
    }

    describe("saving a favorite", () => {
        it("looks up the meal by the given name", async () => {
            arrange(makeUser());

            await saveMealToFavs("Teriyaki Chicken");

            expect(mockGetMealByName).toHaveBeenCalledExactlyOnceWith("Teriyaki Chicken");
        });

        it("persists the meal id for the logged-in user", async () => {
            arrange(makeUser());

            await saveMealToFavs("Teriyaki Chicken");

            expect(favoritesOf("user-1")).toEqual([52772]);
        });

        it("keeps existing favorites", async () => {
            arrange(makeUser({ favoriteMeals: [111] }));

            await saveMealToFavs("Teriyaki Chicken");

            expect(favoritesOf("user-1")).toEqual([111, 52772]);
        });

        it("uses only the first search result", async () => {
            arrange(makeUser());
            mockGetMealByName.mockResolvedValue(mealResults(1, 2, 3));

            await saveMealToFavs("Chicken");

            expect(favoritesOf("user-1")).toEqual([1]);
        });

        it("does not change other users", async () => {
            const other = makeUser({ id: "user-2", email: "other@example.com", favoriteMeals: [999] });
            arrange(makeUser(), other);

            await saveMealToFavs("Teriyaki Chicken");

            expect(getUsers()).toHaveLength(2);
            expect(favoritesOf("user-2")).toEqual([999]);
        });
    });

    describe("duplicates", () => {
        it("does not write when the meal is already a favorite", async () => {
            arrange(makeUser({ favoriteMeals: [52772] }));

            await saveMealToFavs("Teriyaki Chicken");

            expect(favoritesOf("user-1")).toEqual([52772]);
            expect(local.setItem).not.toHaveBeenCalled();
        });

        it("stores the meal once when saved twice", async () => {
            arrange(makeUser());

            await saveMealToFavs("Teriyaki Chicken");
            await saveMealToFavs("Teriyaki Chicken");

            expect(favoritesOf("user-1")).toEqual([52772]);
        });
    });

    describe("user errors", () => {
        it("throws when nobody is logged in", async () => {
            saveUsers([makeUser()]);

            await expect(saveMealToFavs("Teriyaki Chicken")).rejects.toThrow("No users were found");
            expect(mockGetMealByName).not.toHaveBeenCalled();
        });

        it("throws when the session user is not in storage", async () => {
            saveUsers([makeUser()]);
            logIn(makeUser({ id: "deleted-user" }));

            await expect(saveMealToFavs("Teriyaki Chicken")).rejects.toThrow("No users were found");
        });

        it("throws when there are no stored users", async () => {
            logIn(makeUser());

            await expect(saveMealToFavs("Teriyaki Chicken")).rejects.toThrow("No users were found");
        });
    });

    describe("meal lookup errors", () => {
        it("passes on DAO errors without writing", async () => {
            arrange(makeUser());
            mockGetMealByName.mockRejectedValue(new Error("Network down"));

            await expect(saveMealToFavs("Teriyaki Chicken")).rejects.toThrow("Network down");
            expect(local.setItem).not.toHaveBeenCalled();
        });

        it("rejects without writing when no meal matches", async () => {
            arrange(makeUser());
            mockGetMealByName.mockResolvedValue(mealResults());

            await expect(saveMealToFavs("Nothing")).rejects.toThrow();
            expect(local.setItem).not.toHaveBeenCalled();
        });
    });

    describe("removeMealFromFavs", () => {
    let local: ReturnType<typeof createStorage>;

    beforeEach(() => {
        local = createStorage();
        vi.stubGlobal("localStorage", local);
        vi.stubGlobal("sessionStorage", createStorage());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    function arrange(...users: StoredUser[]) {
        saveUsers(users);
        logIn(users[0]);
        local.setItem.mockClear();
    }

    it("removes an existing favorite", () => {
        arrange(makeUser({ favoriteMeals: [52772] }));

        removeMealFromFavs(52772);

        expect(favoritesOf("user-1")).toEqual([]);
    });

    it("removes only the selected favorite", () => {
        arrange(makeUser({ favoriteMeals: [111, 222, 333] }));

        removeMealFromFavs(222);

        expect(favoritesOf("user-1")).toEqual([111, 333]);
    });

    it("keeps favorites unchanged when meal does not exist", () => {
        arrange(makeUser({ favoriteMeals: [111, 222] }));

        removeMealFromFavs(999);

        expect(favoritesOf("user-1")).toEqual([111, 222]);
    });

    it("does not change another user's favorites", () => {
        const other = makeUser({
            id: "user-2",
            email: "other@example.com",
            favoriteMeals: [111, 999],
        });

        arrange(makeUser({ favoriteMeals: [111] }), other);

        removeMealFromFavs(111);

        expect(favoritesOf("user-1")).toEqual([]);
        expect(favoritesOf("user-2")).toEqual([111, 999]);
    });

    it("throws when nobody is logged in", () => {
        saveUsers([makeUser({ favoriteMeals: [111] })]);

        expect(() => removeMealFromFavs(111)).toThrow();
    });

    it("persists the updated favorites in localStorage", () => {
        arrange(makeUser({ favoriteMeals: [111, 222] }));

        removeMealFromFavs(111);

        expect(local.setItem).toHaveBeenCalled();
        expect(favoritesOf("user-1")).toEqual([222]);
    });
});
});