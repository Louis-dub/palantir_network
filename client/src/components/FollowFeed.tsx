import useGetFollowing from "../hooks/follow/useGetFollowing";
import useGetUserById from "../hooks/users/useGetUserById";

function FollowCard({id}: {id: number}) {
    const {data: user, isLoading, error} = useGetUserById(id);

    return (
        <article
            className="flex flex-col items-start p-4 gap-4 w-full bg-[var(--common-card)] text-[var(--common-text-primary)] border-2 border-[var(--common-border)] rounded-[15px]"
        >
            {isLoading
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Loading user...
                </p>
                : error
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Could not load following.
                </p>
                : <div className="mb-6 flex items-center gap-4 border-b border-[var(--common-border)] pb-5 relative">
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-[var(--common-accent)] bg-[var(--common-background)] text-2xl font-bold text-[var(--common-accent)]">
                          {user.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                          <h1 className="break-words text-2xl font-bold sm:text-3xl">{user.username}</h1>
                          <p className="mt-1 text-base font-medium text-[var(--common-accent)]">{user.race}</p>
                      </div>
                  </div>
            }
        </article>
    );
}

export default function FollowFeed() {
    const {data: follows, isLoading, error} = useGetFollowing();

    return (
        <section className="w-full mx-auto p-4 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto">
            {isLoading
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Loading...
                </p>
                : error
                ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                    Could not load following.
                </p>
                : follows?.length === 0
                    ? <p className="border rounded-lg p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                        You aren't following anyone.
                  </p>
                : follows?.map((follow, index) => (
                    <FollowCard id={follow.following_id} key={index} />
                ))
            }
            <br />
        </section>
    );
}
