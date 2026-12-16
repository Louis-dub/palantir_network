import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteFollowing } from "../../api/follow";

export default function useDeleteFollowing() {
    const queryKey = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: deleteFollowing,
        onSuccess: (_data, id) => {
            queryKey.invalidateQueries({ queryKey: ["follow"] });
            queryKey.removeQueries({ queryKey: ["follow", id] });
        },
    });
}
