import { NavLink, Link } from "react-router";

const NavBarApp = () => {

    const itemsMenu = [
        {
            id: 1,
            path: "/",
            text: "Inicio",
        },
        {
            id: 1,
            path: "about",
            text: "Sobre nosotros",
        },
        {
            id: 1,
            path: "admin",
            text: "Admin",
        },
    ];
    return (
        <nav className="w-full bg-slate-950 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-5">

                {/* Logo */}
                <div>
                    <Link to="/">
                        <span className="text-2xl font-extrabold tracking-wider text-red-500">
                            MOVIE
                        </span>
                        <span className="text-2xl font-extrabold tracking-wider">
                            ZONE
                        </span>

                    </Link>

                </div>

                {/* Menú */}
                <ul className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 font-medium text-gray-300 text-sm sm:text-base">
                    {itemsMenu.map((item) => (
                        <li className="hover:text-red-500 transition-colors duration-300 cursor-pointer"
                            key={item.id} >
                            <NavLink to={item.path} className={({isActive})=> isActive ? "bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition-colors duration-300 cursor-pointer" : ""}>
                                {item.text}
                            </NavLink>

                        </li>
                    ))}
                </ul>

            </div>
        </nav>
    );
};

export default NavBarApp;
