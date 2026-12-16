//represents a cleaned response from the meal API
export interface Meal {
    
    idMeal: number;
    strMeal: string;
    strMealAlternate: string;
    strCategory: string;
    strArea: string;
    strCountry: string;
    strInstructions: string;
    strMealThumb: string;
    strTags: string;
    strYoutube: string;
    strIngredients: string[];
    strMeasures: string[];
    strSource: string;
    strImageSource: string;
    strCreativeCommonsConfirmed: string;
    dateModified: Date | null;

  
}