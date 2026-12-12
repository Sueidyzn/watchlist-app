import { defineStore } from "pinia";
import { login, register } from "../services/AuthService";

interface User {
    id: number;
    nome: string;
    email: string;
    token: string;
}

interface RegisterData {
    nome: string;
    email: string;
    senha: string;
}

interface UserState{
    user: User | null;
}

export const useUserStore = defineStore("user", {
    state: (): UserState => ({
        user: JSON.parse(localStorage.getItem("user") || "null" ), 
    }),

    actions: {
        async loginUser(email: string, senha: string): Promise<void>{
            const user = await login(email, senha);

            this.user = user
            localStorage.setItem("user", JSON.stringify(user))
        },

        async registerUser(data: RegisterData): Promise<User>{
            return await register(data);
        },

        logout() {
            this.user = null
            localStorage.removeItem("user")
        }
    },
    
})