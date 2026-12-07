import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = async (username, password) => {
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:3001/users"
            );

            if (!response.ok) {
                throw new Error("Serverda xatolik!");
            }
            const data = await response.json();
            const foundUser = data.find(
                (item) =>
                    item.username === username &&
                    item.password === password
            );

            if (foundUser) {
                setUser(foundUser);
                return true;
            }
            return false;

        } catch (error) {
            console.log(error);
            return false;

        } finally {
            setLoading(false);
        }
    };


    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
}
export function useAuth() {
    return useContext(AuthContext);
}