import React, { createContext, useState, useEffect } from 'react';
import { getToken, removeToken, storeToken } from '../storage/authStorage';
import { apiRequest } from '../api/client';
 
type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
};

type AuthContextType = {
    user: User | null;
    isLoadingUser: boolean;
    signIn: (email: string, password: string) => Promise<string | null>;
    signUp: (firstName: string, lastName: string, email: string, password: string) => Promise<string | null>;
    signOut: () => Promise<void>;   
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: any) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoadingUser, setIsLoadingUser] = useState(true);

    useEffect(() => {
        restoreSession();
    }, []);

    const restoreSession = async ()=>{
        const token = await getToken();

        if(!token){
            setIsLoadingUser(false);
            return;
        }
        const res = await apiRequest("auth/me", "GET", undefined, token);
        if(res.user){
            setUser(res.user);
        }
        setIsLoadingUser(false);
    }

    const signIn = async (email: string, password: string) => {
        try{
            const res = await apiRequest("auth/login", "POST", { email, password });
            if(!res.token || !res.user){
                return "Invalid credentials";
            }
            await storeToken(res.token);
            setUser(res.user);
            return null;

        }catch(error){
            return "Failed to sign in";
        }
    }


    const signUp = async (firstName: string, lastName: string, email: string, password: string) => {
        try{
            const res = await apiRequest("auth/register", "POST", { firstName, lastName, email, password });
            if(!res.token || !res.user){
                return "Registration failed";
            }
            await storeToken(res.token);
            setUser(res.user);
            return "Registration successful!"
        }catch(error){
            console.log("error: ", error)
            
            return "Failed to sign up";
        }

    }

    const signOut = async () => {
        await removeToken();
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{ user, isLoadingUser, signIn, signUp, signOut }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}






















































// import React, {createContext, useContext, useEffect, useState} from 'react'; 
// import { signIn as apiSignIn, signUp as apiSignUp } from '../api/auth.api';



// type AuthContextType = { 
//     isLoadingUser: boolean;
//     signIn: (email: string, password: string)=> Promise<string | null>;
//     signUp: (firstName: string, lastName: string, email: string, password: string)=> Promise<string | null>;
//     signOut: () => Promise<void>;
// }


// const AuthContext =  createContext<AuthContextType | undefined>(undefined);


// export function AuthProvider ({children}: {children: React.ReactNode}) {
    
//     const [user, setUser] = useState();
    
//     const [isLoadingUser, setIsLoadingUser] = useState<boolean>(true);
//     const[error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         getUser();
//     }, []);

//     const getUser = async () => {
//         try{
//             const session = await getUser();
//             setUser(session);
//         }catch (error){
//             setUser(null);
//         }finally{
//             setIsLoadingUser(false);
//         }
//     }

//     const signUp = async (firstName: string, lastName: string, email: string, password: string) => {
//         try{
//             const register = await apiSignUp(firstName, lastName, email, password);
//             const login = await apiSignIn(email, password);
//             if(!login){
//             return null;
//         }
//         }catch (error){
//             if(error instanceof Error){
//                 return error.message;
//             }
//     }
//     const signIn = async (email: string, password: string) => {
//         try{
//             const login = await apiSignIn(email, password);
//             const session = await getUser();
//             return null;
//         }catch (error){
//             if(error instanceof Error){
//                 return error.message;
//             }


//         }
       
//     }
    

//     return  (
//         <AuthContext.Provider value={{user, isLoadingUser, signUp, signIn, signOut}}>
//             {children}
//         </AuthContext.Provider>
            
//     );

// }}

// export function useAuth(){
//     const context = useContext(AuthContext);
//     if(context === undefined){
//         throw new Error("useAuth must be used within an AuthProvider");
//     }
//     return context;

// }