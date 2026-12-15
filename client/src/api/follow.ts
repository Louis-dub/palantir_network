export type Following = {
    following_id: number;
}

export async function getFolling(): Promise<Following[]> {
    const response = await fetch("/api/follow/following");

    if (!response.ok)
        throw new Error("Could not access to your followings.");
    return response.json();
}
