import { useQuery } from "@tanstack/react-query";
import { getFollowing } from "../../api/follow";

export default function useGetFollowing() {
    return useQuery({
        queryKey: ["follow"],
        queryFn: () => getFollowing,
    });
}
