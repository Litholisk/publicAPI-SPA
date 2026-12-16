import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// Adjust this path to your file.
import * as api from "./MealDAO";

const BASE = "https://www.themealdb.com/api/json/v1/1";
const fetchMock = vi.fn();

function respond(body: unknown, status = 200) {
    fetchMock.mockResolvedValue({
        ok: status >= 200 && status < 300,
        status,
        json: async () => body,
    });
}

function rawMeal(overrides: Record<string, unknown> = {}) {
    return {
        idMeal: "52772",
        strMeal: "Teriyaki Chicken Casserole",
        strCategory: "Chicken",
        strArea: "Japanese",
        strIngredient1: "  soy sauce  ",
        strMeasure1: " 3/4 cup ",
        strIngredient2: "water",
        strMeasure2: null,
        strIngredient3: "   ",
        strMeasure3: "1 tbsp",
        strIngredient4: "",
        strIngredient5: null,
        strIngredient20: "rice",
        strMeasure20: "3 cups",
        dateModified: "2024-03-01 10:00:00",
        ...overrides,
    };
}

const requestedUrl = () => String(fetchMock.mock.calls[0][0]);

beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

// name, call, expected URL, valid response body
const endpoints: [string, () => Promise<unknown>, string, unknown][] = [
    ["getMealByName", () => api.getMealByName("pie"), `${BASE}/search.php?s=pie`, { meals: [rawMeal()] }],
    ["getRandomMeal", () => api.getRandomMeal(), `${BASE}/random.php`, { meals: [rawMeal()] }],
    ["getMealById", () => api.getMealById(52772), `${BASE}/lookup.php?i=52772`, { meals: [rawMeal()] }],
    ["getMealsByFirstLetter", () => api.getMealsByFirstLetter("a"), `${BASE}/search.php?f=a`, { meals: [rawMeal()] }],
    ["getMealsByIngredient", () => api.getMealsByIngredient("rice"), `${BASE}/filter.php?i=rice`, { meals: [rawMeal()] }],
    ["getMealsByCategory", () => api.getMealsByCategory("Beef"), `${BASE}/filter.php?c=Beef`, { meals: [rawMeal()] }],
    ["getMealsByArea", () => api.getMealsByArea("Thai"), `${BASE}/filter.php?a=Thai`, { meals: [rawMeal()] }],
    ["getAllCategories", () => api.getAllCategories(), `${BASE}/categories.php`, { categories: [] }],
    ["getAllAreas", () => api.getAllAreas(), `${BASE}/list.php?a=list`, { meals: [] }],
    ["getAllCountries", () => api.getAllCountries(), `${BASE}/list.php?a=list`, { meals: [] }],
    ["getAllIngredients", () => api.getAllIngredients(), `${BASE}/list.php?i=list`, { meals: [{ idIngredient: "1" }] }],
];

describe.each(endpoints)("%s: request", (_name, call, url, body) => {
    it("calls the correct URL", async () => {
        respond(body);
        await call().catch(() => { }); // only the URL matters here
        expect(requestedUrl()).toBe(url);
    });

    it("rejects on an HTTP error", async () => {
        respond({}, 500);
        await expect(call()).rejects.toThrow("Status: 500");
    });

    it("propagates network failures", async () => {
        fetchMock.mockRejectedValue(new Error("offline"));
        await expect(call()).rejects.toThrow("offline");
    });
});

describe.each([
    ["getMealByName", () => api.getMealByName("x")],
    ["getRandomMeal", () => api.getRandomMeal()],
    ["getMealById", () => api.getMealById(1)],
    ["getMealsByFirstLetter", () => api.getMealsByFirstLetter("x")],
    ["getMealsByIngredient", () => api.getMealsByIngredient("x")],
    ["getMealsByCategory", () => api.getMealsByCategory("x")],
    ["getMealsByArea", () => api.getMealsByArea("x")],
] as [string, () => Promise<unknown>][])("%s: no results", (_name, call) => {
    it.each([[null], [[]]])("rejects when meals is %j", async (meals) => {
        respond({ meals });
        await expect(call()).rejects.toThrow(/No meal found/);
    });
});

describe.each([
    ["getMealByName", async () => (await api.getMealByName("x"))[0]],
    ["getMealsByFirstLetter", async () => (await api.getMealsByFirstLetter("x"))[0]],
    ["getRandomMeal", () => api.getRandomMeal()],
    ["getMealById", () => api.getMealById(52772)],
])("%s: mapping", (_name, call) => {
    it("copies fields and collects trimmed, non-blank ingredients", async () => {
        respond({ meals: [rawMeal()] });
        const meal = await call();
        expect(meal).toMatchObject({ idMeal: "52772", strMeal: "Teriyaki Chicken Casserole" });
        expect(meal.strIngredients).toEqual(["soy sauce", "water", "rice"]);
        expect(meal.strMeasures).toEqual(["3/4 cup", "", "3 cups"]);
        expect(meal.dateModified).toEqual(new Date("2024-03-01 10:00:00"));
    });

    it("does not turn a null dateModified into 1970", async () => {
        respond({ meals: [rawMeal({ dateModified: null })] });
        const meal = await call();
        // Assumes you want null or undefined for "never modified".
        expect(meal.dateModified ?? null).toBeNull();
    });
});

describe("input encoding", () => {
    it("encodes special characters in the search term", async () => {
        respond({ meals: [rawMeal()] });
        await api.getMealByName("mac & cheese");
        expect(new URL(requestedUrl()).searchParams.get("s")).toBe("mac & cheese");
    });
});

describe("list endpoints: parsing", () => {
    it("getAllCategories returns category names", async () => {
        respond({ categories: [{ strCategory: "Beef" }, { strCategory: "Dessert" }] });
        await expect(api.getAllCategories()).resolves.toEqual(["Beef", "Dessert"]);
    });

    it("getAllAreas returns area names, including more than 20", async () => {
        const meals = Array.from({ length: 25 }, (_, i) => ({ strArea: `Area ${i}` }));
        respond({ meals });
        await expect(api.getAllAreas()).resolves.toEqual(meals.map((m) => m.strArea));
    });

    it("getAllCountries returns country names", async () => {
        // Assumes each list.php?a=list entry has strCountry, as your meal model does.
        respond({ meals: [{ strArea: "Thai", strCountry: "Thailand" }] });
        await expect(api.getAllCountries()).resolves.toEqual(["Thailand"]);
    });

    it("getAllIngredients maps each ingredient", async () => {
        const item = { idIngredient: "1", strIngredient: "Chicken", strDescription: null };
        respond({ meals: [{ ...item, strType: null }] });
        await expect(api.getAllIngredients()).resolves.toEqual([item]);
    });

    it("getAllIngredients rejects an empty result", async () => {
        respond({ meals: null });
        await expect(api.getAllIngredients()).rejects.toThrow("No ingredients found");
    });
});