import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export function PublicRoute({ children }) {
    const { isLoggedIn } = useContext(AuthContext)

    if (!isLoggedIn) {

        return children;

    }

    return <Navigate to="/" replace />

}