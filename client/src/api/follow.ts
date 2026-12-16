export type Following = {
    following_id: number;
}

export async function getFollowing(): Promise<Following[]> {
    const token = sessionStorage.getItem("token");
    const response = await fetch("/api/follow/following", {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok)
        throw new Error("Could not access to your followings.");
    return response.json();
}

export async function postFollowSomeone(following_id: number) {
    const token = sessionStorage.getItem("token");
    const response = await fetch(`/api/follow/${following_id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorResponse: { error: string } = await response.json();
        throw new Error(errorResponse.error);
    }
}

export async function deleteFollowing(followId: number) {
    const token = sessionStorage.getItem("token");
    const response = await fetch(`/api/follow/${followId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });;

    if (!response.ok) {
        const errorRespone: { error: string } = await response.json();
        throw new Error(errorRespone.error);
    }
}
