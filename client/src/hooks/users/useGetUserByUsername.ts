import { useQuery } from "@tanstack/react-query";
import { getUserByUsername } from "../../api/users";

export function useGetUserByUsername(username: string) {
    return useQuery({
        queryKey: ["user", username],
        queryFn: () => getUserByUsername(username),
        enabled: username !== "",
    });
}
