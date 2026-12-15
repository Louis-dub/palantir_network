import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postFollowSomeone } from "../../api/follow";

export default function usePostFollowSomeone() {
    const queryKey = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: postFollowSomeone,
        onSuccess: () => queryKey.invalidateQueries({ queryKey: ["follow"]}),
    });
}
