import { type User } from "./auth";

export async function getUserByUsername(username: string): Promise<User> {
    const response = await fetch(`/api/user/${username}`);

    if (!response.ok) {
        const errorResponse: { error: string } = await response.json();
        throw new Error(errorResponse.error);
    }
    return response.json();
}
