import { useState, type SubmitEvent } from "react";
import { TbCrystalBall } from "react-icons/tb";

type AutocompleteInputProps = {
    users: {
        data: { username: string }[],
        isLoading: boolean,
        error: Error | null,
    };
    handleSubmit: (inputValue: string) => void;
}

export default function AutocompleteInput({ users, handleSubmit }: AutocompleteInputProps) {
    const [inputValue, setInputValue] = useState<string>("");

    function autoHandleSubmit(e: SubmitEvent) {
        e.preventDefault();
        handleSubmit(inputValue);
        setInputValue("");
    }

    return (
        <div className="relative w-full md:w-auto">
            <form
                className="flex items-center rounded-full border border-[var(--common-border)] bg-[var(--common-card)] px-2"
                onSubmit={e => autoHandleSubmit(e)}
            >
                <input
                    type="search"
                    name="search"
                    id="search"
                    placeholder="Search someone"
                    autoComplete="nope"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    required
                    className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[var(--common-text-primary)] outline-none placeholder:text-[var(--common-text-secondary)]"
                />
                <button
                    type="submit"
                    className="shrink-0 rounded-full p-2 text-[var(--common-accent)] hover:bg-[var(--common-background)] hover:scale-110 active:scale-95 transition-all ease-out"
                >
                    <TbCrystalBall size={24} />
                </button>
            </form>

            {inputValue && (
                <div className="absolute top-full left-0 z-10 mt-1 w-full overflow-hidden rounded-xl border border-[var(--common-border)] bg-[var(--common-card)] shadow-lg">
                    {users.isLoading ? (
                        <p className="px-4 py-3 text-sm text-[var(--common-text-secondary)]">Loading...</p>
                    ) : users.error ? (
                        <p className="px-4 py-3 text-sm text-[var(--common-text-secondary)]">Unable to load suggestions.</p>
                    ) : users.data.length > 0 ? (
                        <ul className="max-h-48 overflow-y-auto py-1">
                            {users.data.filter(user => user.username.startsWith(inputValue)).map((user, index) => (
                                <li key={index}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleSubmit(user.username);
                                            setInputValue("");                                            
                                        }}
                                        className="w-full px-4 py-2 text-left text-sm text-[var(--common-text-primary)] hover:bg-[var(--common-background)] transition-colors"
                                    >
                                        {user.username}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="px-4 py-3 text-sm text-[var(--common-text-secondary)]">No results.</p>
                    )}
                </div>
            )}
        </div>
    );
}
