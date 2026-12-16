import type { Following } from "../api/follow";
import type { Post } from "../api/posts";
import { useAuth } from "../contexts/useAuth";
import useGetFollowing from "../hooks/follow/useGetFollowing";
import useGetPostsById from "../hooks/posts/useGetPostsById";
import usePosts from "../hooks/posts/usePosts";
import PostCard from "./PostCard";

type PostsFeedProps = {
    posts: Post[];
    isLoadingPosts: boolean;
    error: Error;
    follow?: Following[] | null;
}

function PostsFeed({posts, isLoadingPosts, error, follow}: PostsFeedProps) {
    const {user} = useAuth();
    const filterFollow = follow ? follow.map(f => f.following_id) : [];

    return (
        <section className="w-full mx-auto p-4 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto">
            {isLoadingPosts || !user
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Loading...
                </p>
                : error
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Could not load posts.
                </p>
                : posts?.length === 0
                    ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                        No posts published.
                  </p>
                : posts?.filter(post =>
                        !follow ||
                        filterFollow.includes(post.author_id) || post.author_id === user.id
                ).map(post => (
                    <PostCard
                        post={post}
                        btnDelete={post.author_id === user.id}
                        userId={user.id}
                        key={post.id}
                    />
                ))
            }
            <br />
            <br />
            <br />
            <br />
        </section>
    );
}

export function PostsAll() {
    const {data: posts, isLoading, error} = usePosts();
    const {data: follow, isLoading: loadFollow, error: errorFollow} = useGetFollowing();
    return (
        <>
            {loadFollow
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Loading...
                </p>
                : errorFollow
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Could not load follow.
                </p>
                : <PostsFeed posts={posts} isLoadingPosts={isLoading} error={error} follow={follow} />
            }
        </>
    );
}

export function PostsByUsername({ userId }: { userId: number }) {
    const {data: posts, isLoading, error} = useGetPostsById(userId);
    return <PostsFeed posts={posts} isLoadingPosts={isLoading} error={error} />;
}
