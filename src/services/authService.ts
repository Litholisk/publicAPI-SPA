import type {User, StoredUser} from "../model/User";

const USERS_KEY = "chef_cherie_users";

// : StoredUser[] -> Returns an array of stored users. 
// localStorage.getItem() -> Retrieves stored data from the browser
// JSON.parse(users) -> Converts a JSON string into Javascript Data

function getUsers() : StoredUser[]{
    const users = localStorage.getItem(USERS_KEY);

    return users ? JSON.parse(users) : [] ;
}

function saveUsers(users : StoredUser[]) : void{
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

    if(existingUser){
        throw new Error ("An account with this email already exists.");
    }

    const newUser : StoredUser = {
        id: crypto.randomUUID(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        passwordHash: passwordHash
    };

    users.push(newUser);
    saveUsers(users);

    return{
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email
    };

}