import { useEffect, useState } from "react";
import { Header, type UserState } from "./components/Header";
import LoginForm from "./components/LoginForm";
import { useAuth } from "./contexts/useAuth";
import RegisterForm from "./components/RegisterForm";
import CreatePost from "./components/CreatePost";
import { PostsAll, PostsByUsername } from "./components/PostsFeed";
import { type User } from "./api/auth";
import Profile from "./components/Profile";

export default function App() {
    const {user} = useAuth();
    const [userSearch, setUserSearch] = useState<User | undefined>(undefined);
    const [userState, setUserState] = useState<UserState>({isLoading: false, error: null});
    
    const [form, setForm] = useState<"login" | "register">("login");

    useEffect(() => {
        document.documentElement.dataset.theme = user?.race.toLocaleLowerCase() || "general";
    }, [user]);

    return (
        <>
            {user
                ? (<>
                       <Header
                           setUser={setUserSearch}
                           setUserState={setUserState}
                       />
                       <main>
                           {userState.isLoading ? (
                               <p className="border rounded-lg m-4 p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                                   Loading...
                               </p>
                           ) : userState.error ? (
                               <p className="border rounded-lg m-4 p-4 bg-[var(--common-card)] border-[var(--common-border)] text-[var(--common-text-secondary)]">
                                   The Palantír does not recognise this child of Arda.
                               </p>
                           ) : !userSearch ? (
                               <div className="flex justify-between">
                                   <Profile user={null}/>
                                   <div className="relative w-full">
                                       <PostsAll />
                                       <CreatePost />
                                   </div>
                               </div>
                           ) :(<div className="w-full flex flex-col justify-between min-[769px]:flex-row">
                                   <Profile user={userSearch} />
                                   <PostsByUsername userId={userSearch.id} />
                               </div>)}
                       </main>
                   </>)
                : form === "login"
                ? <LoginForm onShowRegister={() => setForm("register")} />
                : <RegisterForm onShowLogin={() => setForm("login")} />}
        </>
    )
}
