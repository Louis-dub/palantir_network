import { type User } from "./auth";

export async function getUserByID(id: number): Promise<User> {
    const response = await fetch(`/api/user/${id}`);

    if (!response.ok) {
        const errorResponse: { error: string } = await response.json();
        throw new Error(errorResponse.error);
    }
    return response.json();
}

export async function getUserByUsername(username: string): Promise<User> {
    const response = await fetch(`/api/user/${username}`);

    if (!response.ok) {
        const errorResponse: { error: string } = await response.json();
        throw new Error(errorResponse.error);
    }
    return response.json();
}

export async function getUsername(): Promise<{ username: string }[]> {
    const response = await fetch("/api/user");

    if (!response.ok) {
        const errorResponse: { error: string } = await response.json();
        throw new Error(errorResponse.error);
    }
    return response.json();
}
