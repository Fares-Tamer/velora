import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
    const [token, setToken] = useState(
        localStorage.getItem("token") || null
    );
    
    const [userData, setUserData] = useState(JSON.parse(localStorage.getItem("userData")) || {})
    const isLoggedIn = !!token;

    function login(userToken, user) {
        localStorage.setItem("token", userToken);
        localStorage.setItem("userData", JSON.stringify(user))
        setToken(userToken);
        setUserData(user)
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("userData");
        setToken(null);
        setUserData(null);
    }



    const requireAuth = () => {

        if (isLoggedIn) return true;
        toast.custom((t) => (
            <div className="flex items-center gap-4 rounded-2xl bg-slate-900 px-5 py-4 text-white shadow-xl">

                <div>
                    <p className="font-semibold">
                        Please sign in first
                    </p>

                    <p className="text-sm text-slate-300">
                        Login to continue using this feature.
                    </p>
                </div>

                <button
                    onClick={() => {
                        
                        toast.dismiss(t.id);
                        window.location.href = "/login"; 
                    }}
                    className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold"
                >
                    Login
                </button>

            </div>
        ));

        return false;
    };
    
    useEffect(() => {
        const storedToken = localStorage.getItem("token");

        if (storedToken) {
            setToken(storedToken);
        }
    }, []);

    const value = {
        token,
        isLoggedIn,
        requireAuth,
        login,
        logout,
        setUserData,
        userData
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}