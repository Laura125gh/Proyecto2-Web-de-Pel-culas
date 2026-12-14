
import { createContext, useState } from 'react';

export const UserContext = createContext(null);

const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const logIn = (correo, password) => {
        let users = JSON.parse(localStorage.getItem("users")) || [];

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