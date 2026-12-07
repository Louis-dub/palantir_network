import { useEffect, useState, type SubmitEvent } from "react";
import type { User } from "../api/auth";
import Logo from "../assets/logo_palantir.webp";
import { useGetUserByUsername } from "../hooks/users/useGetUserByUsername";
import AutocompleteInput from "./AutocompleteInput";
import useGetUsername from "../hooks/users/useGetUsername";

export type UserState = {
    isLoading: boolean;
    error: Error;
}

export function Header({ setUser, setUserState }: {
    setUser: (user: User | undefined) => void,
    setUserState: (userState: UserState) => void,
}) {
    const [searchQuery, setSearchQuery] = useState<string>("");

    const {data: user, isLoading, error} = useGetUserByUsername(searchQuery);
    const {data: users, isLoading: usersLoading, error: usersError} = useGetUsername();

    useEffect(() => {
        if (searchQuery !== "") {
            setUser(user);
            setUserState({ isLoading, error });
        }
    }, [user, isLoading, error, searchQuery, setUser, setUserState]);

    function handleSubmit(e: SubmitEvent, inputValue: string) {
        e.preventDefault();
        setSearchQuery(inputValue);
    }

    function handleHome() {
        setUser(undefined);
        setUserState({isLoading: false, error: null});
    }
    
    return (
        <header className="sticky top-0 z-50 flex flex-col gap-4 items-stretch md:static md:flex-row md:justify-between md:items-center p-4 items-center bg-[var(--common-accent)] text-[var(--common-background)]">
            <div
                className="flex justify-center gap-4 items-center cursor-pointer hover:scale-110 active:scale-95 transition-all ease-out"
                onClick={handleHome}
            >
                <img src={Logo} alt="Logo" className="h-16 rounded-[15px]"/>
                <h1 className="text-3xl font-bold">Palantír</h1>
            </div>
            <div>
                <nav>
                    <ul className="flex flex-wrap justify-center gap-4 items-center text-xl">
                        <li className="cursor-pointer hover:scale-110 active:scale-95 transition-all ease-out" onClick={handleHome}>Home</li>
                        <li className="cursor-pointer hover:scale-110 active:scale-95 transition-all ease-out">Followers</li>
                        <li className="cursor-pointer hover:scale-110 active:scale-95 transition-all ease-out">Following</li>
                        <li className="cursor-pointer hover:scale-110 active:scale-95 transition-all ease-out">Settings</li>
                    </ul>
                </nav>
            </div>
            <AutocompleteInput
                users={{data: users, isLoading: usersLoading, error: usersError}}
                handleSubmit={handleSubmit}
            />
        </header>
    )
}
