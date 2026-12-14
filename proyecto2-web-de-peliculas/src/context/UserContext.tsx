
import { createContext, useState } from 'react';

export const UserContext = createContext(null);

const UserContextProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    // Funcion de inicio de sesión
    const logIn = (correo, password) => {
        const users = JSON.parse(localStorage.getItem("users")) || null;

        if (!users) {
            return { ok: false, message: "No hay datos de usuarios en la BD" };
        }

        const findUser = users.find((users) => users.correo === correo && users.password === password);

        if (!findUser) {
            return { ok: false, message: "Correo o contraseña incorrecta" };
        } else {
            const { correo, id, rol } = findUser;
            setUser({ correo, id, rol });
            return { ok: true, message: "Login ok!" };
        };
    };
      


     // Funcion para cerrar sesión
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
