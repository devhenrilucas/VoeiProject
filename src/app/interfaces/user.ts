
export interface User {
    "username": string;
    "email": string;
    "name": string;
    "password": string;
    "id": number;
}

export interface RegisterRequest {
    "username": string;
    "email": string;
    "name": string;
    "password": string;
    "confirmPassword": string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: User;
}