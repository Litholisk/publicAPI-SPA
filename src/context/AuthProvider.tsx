import {useState,} from 'react';
import type {ReactNode} from 'react';
import type {User} from '../model/User';
import {AuthContext} from "./AuthContext";
import {login as loginUser, saveSession, getSession, clearSession} from "../services/authService";

interface AuthProviderProps{
    children : ReactNode;
}

export function AuthProvider ({children} : AuthProviderProps){
    const [user, setUser] = useState<User | null>(getSession); 

    async function login(email:string, password:string) : Promise<void>{
        const loggedInUser = await loginUser(email, password);
        saveSession(loggedInUser);
        setUser(loggedInUser);

        setUser(loggedInUser);
    }
    function logout(): void{
        clearSession();
        setUser(null); //clears the current user from React state
    }
    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider value = {{user, isAuthenticated, login, logout}}> {children}</AuthContext.Provider>
    )
}