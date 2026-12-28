
import { createContext, useState, type ReactNode } from 'react';



type Props = {
    children: ReactNode;
};

type User = {
    correo: string;
    id: number;
    rol: string;
};

type StoredUser = User & {
    password: string;
};

type LoginResult = {
    ok: boolean;
    message: string;
};

type UserContexType = {
    user: User | null;
    logIn: (correo: string, password: string) => LoginResult;
    logOut: () => void;
};

export const UserContext = createContext<UserContexType | null>(null);

const UserContextProvider = ({ children }: Props) => {
    const [user, setUser] = useState<User | null>(null);

    const logIn = (correo: string, password: string): LoginResult => {
        const guardadas = localStorage.getItem("users");
        let users: StoredUser[] = guardadas ? JSON.parse(guardadas) : [];

        if (users.length === 0) {
            users = [
                { id: 1, correo: "admin@gmail.com", password: "admin123", rol: "admin" }
            ];
            localStorage.setItem("users", JSON.stringify(users));
        }

        const findUser = users.find((u) => u.correo === correo && u.password === password);

        if (!findUser) {
            return { ok: false, message: "Correo o contraseña incorrecta" };
        } else {
            const { correo, id, rol } = findUser;
            setUser({ correo, id, rol });
            return { ok: true, message: "Login ok!" };
        };
    };

    const logOut = () => {
        setUser(null);
    };

    return (
        <UserContext.Provider value={{ user, logIn, logOut }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContextProvider;