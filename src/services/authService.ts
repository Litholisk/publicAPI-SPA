import type {User, StoredUser} from "../model/User";

const USERS_KEY = "chef_cherie_users";
const SESSION_KEY = "chef_cherie_session";

// : StoredUser[] -> Returns an array of stored users. 
// localStorage.getItem() -> Retrieves stored data from the browser
// JSON.parse(users) -> Converts a JSON string into Javascript Data

export function getUsers() : StoredUser[]{
    const users = localStorage.getItem(USERS_KEY);

    return users ? JSON.parse(users) : [] ;
}

export function saveUsers(users : StoredUser[]) : void{
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password : string) : Promise<string>{
    const encoder = new TextEncoder();

    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray.map(byte=> byte.toString(16).padStart(2, "0")).join("");
}

export async function register(
    fullName : string,
    email : string,
    password: string

) : Promise<User> {
    const users = getUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const passwordHash = await hashPassword(password);

    const existingUser = users.find(user => user.email === normalizedEmail);

    let emptyFavs: number[] = [];

    if(existingUser){
        throw new Error ("An account with this email already exists.");
    }

    const newUser : StoredUser = {
        id: crypto.randomUUID(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        passwordHash: passwordHash,
        favoriteMeals: emptyFavs
    };

    users.push(newUser);
    saveUsers(users);

    return{
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email
    };

}
export async function login(email: string, password: string) : Promise<User>{
    
    const normalizedEmail = email.trim().toLocaleLowerCase();
    
    const users = getUsers();
    
    const user = users.find(user => user.email === normalizedEmail);

    if(!user){
        throw new Error("Invalid email or password.");
    }

    const passwordHash = await hashPassword(password);

    if(user.passwordHash != passwordHash){
        throw new Error("Invalid email or password.");
    }

    return {
        id: user.id,
        fullName: user.fullName,
        email: user.email
    }
}
export function saveSession(user : User):void{
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
export function getSession(): User | null {
    const session = sessionStorage.getItem(SESSION_KEY);

    if(!session){
        return null;
    }
    try{
        return JSON.parse(session) as User;
    } catch {
        sessionStorage.removeItem(SESSION_KEY);
        return null;
    }
}

export function clearSession() : void {
    sessionStorage.removeItem(SESSION_KEY);
}