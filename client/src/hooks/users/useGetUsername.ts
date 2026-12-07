import { useQuery } from "@tanstack/react-query";
import { getUsername } from "../../api/users";

export default function useGetUsername() {
    return useQuery({
        queryKey: ["users"],
        queryFn: getUsername,
    });
}
