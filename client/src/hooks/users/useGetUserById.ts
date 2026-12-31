import { useQuery } from "@tanstack/react-query";
import { getUserByID } from "../../api/users";

export default function useGetUserById(id: number) {
    return useQuery({
        queryKey: ["user", id],
        queryFn: () => getUserByID(id),
        enabled: id !== undefined,
    });
}
