
import { apiRequest } from "./client";

export async function signIn(email: string, password: string) {
    try {
        const response = await apiRequest("auth/login", "POST", { email, password });
        return response.data; 
    } catch (error: any) {
        if (error.response && error.response.data && error.response.data.message) {
            return error.response.data.message; 
        }
        return "An unknown error occurred.";
    }
}

export async function signUp(firstName: string, lastName: string, email: string, password: string) {
    try {
        const response = await apiRequest("auth/register", "POST", { firstName, lastName, email, password });
        return response.data; 
    } catch (error: any) {
        if (error.response && error.response.data && error.response.data.message) {
            return error.response.data.message; 
        }
        return "An unknown error occurred.";
    }
}