export interface User{
    id: string;
    fullName: string;
    email: string;
    
}
export interface StoredUser extends User{
    passwordHash: string;
    favoriteMeals: number[];
}