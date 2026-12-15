import {createContext} from 'react'
import type {User} from '../model/User';

export interface AuthContextType {
    user : User | null;
    isAuthenticated : boolean;
    login : (email: string, password: string) => Promise<void>;
    logout : () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined); //Initial value is undefined because we have not connected an authentication provider yet.