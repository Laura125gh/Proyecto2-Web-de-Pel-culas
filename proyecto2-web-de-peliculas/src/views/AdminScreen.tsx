
import { useState, useEffect } from 'react';
import { peliculas as peliculasIniciales } from "../data/peliculas";






const AdminScreen = () => {
    const [peliculas, setPeliculas] = useState<any[]>([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [editando, setEditando] = useState<any>(null);

    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const [imagen, setImagen] = useState("");

    const [publicado, setPublicado] = useState(true);



    // Este useEffect sirve para que, cuando ingreses al Panel de Administración, se carguen automáticamente
    //  las películas.

    useEffect(() => {
        const guardadas = localStorage.getItem("movies");

        if (guardadas && JSON.parse(guardadas).length > 0) {
            setPeliculas(JSON.parse(guardadas));
        } else {
            setPeliculas(peliculasIniciales);
            localStorage.setItem("movies", JSON.stringify(peliculasIniciales));
        }
    }, []);

    const guardarEnStorage = (lista: any[]) => {
        setPeliculas(lista);
        localStorage.setItem("movies", JSON.stringify(lista));
    };

    const abrirNuevo = () => {
        setEditando(null);
        setCodigo("");
        setNombre("");
        setCategoria("");
        setDescripcion("");

        setImagen("");

        setPublicado(true);
        setMostrarModal(true);
    };

    const abrirEditar = (p: any) => {
        setEditando(p);
        setCodigo(p.codigo);
        setNombre(p.nombre);
        setCategoria(p.categoria);
        setDescripcion(p.descripcion);

        setImagen(p.imagen || "");

        setPublicado(p.publicado);
        setMostrarModal(true);
    };

    const guardarPelicula = () => {
        if (!codigo || !nombre) {
            alert("Falta código y nombre");
            return;
        }
        if (editando) {
            const nuevaLista = peliculas.map((p) =>
                p.codigo === editando.codigo
                    ? { ...p, codigo, nombre, categoria, descripcion, imagen, publicado }
                    : p
            );
            guardarEnStorage(nuevaLista);
        } else {
            if (peliculas.find((p) => p.codigo === codigo)) {
                alert("Ese código ya existe");
                return;
            }

            const nuevaLista = [...peliculas, {
                codigo,
                nombre,
                categoria,
                descripcion,
                imagen,
                publicado,
                destacada: false
            }];

            guardarEnStorage(nuevaLista);
        }
        setMostrarModal(false);
    };

    const borrarPelicula = (codigoBorrar: string) => {
        if (confirm("¿Borrar esta película?")) {
            const nuevaLista = peliculas.filter((p) => p.codigo !== codigoBorrar);
            guardarEnStorage(nuevaLista);
        }
    };

    const destacarPelicula = (codigoDestacar: string) => {
        const nuevaLista = peliculas.map((p) => ({
            ...p,
            destacada: p.codigo === codigoDestacar ? true : false,
        }));
        guardarEnStorage(nuevaLista);
    };

    const cerrarSesion = () => {
        window.location.href = "/admin/login";
    };

    return (
        <div className="min-h-screen bg-[#1E3A8A] text-white p-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Panel de Administración</h1>
                <button onClick={cerrarSesion} className="bg-red-500 px-4 py-2 rounded">
                    Cerrar sesión
                </button>
            </div>

            <button onClick={abrirNuevo} className="bg-green-500 px-4 py-2 rounded mt-6">
                + Agregar nueva película
            </button>

            <div className="bg-white text-black rounded mt-6 overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2 text-left">Código</th>
                            <th className="p-2 text-left">Nombre</th>
                            <th className="p-2 text-left">Categoría</th>
                            <th className="p-2 text-left">Descripción</th>
                            <th className="p-2 text-left">Publicado</th>
                            <th className="p-2 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {peliculas.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-4 text-center">
                                    Todavía no hay películas. Agregá una con el botón de arriba.
                                </td>
                            </tr>
                        )}
                        {peliculas.map((p) => (
                            <tr key={p.codigo} className="border-t">
                                <td className="p-2">{p.codigo}</td>
                                <td className="p-2 font-bold">{p.nombre} {p.destacada && "⭐ Destacada"}</td>
                                <td className="p-2">{p.categoria}</td>
                                <td className="p-2">{p.descripcion}</td>
                                <td className="p-2">{p.publicado ? "Sí" : "No"}</td>
                                <td className="p-2 flex gap-2">
                                    <button onClick={() => abrirEditar(p)} className="bg-blue-500 text-white px-2 py-1 rounded">Editar</button>
                                    <button onClick={() => borrarPelicula(p.codigo)} className="bg-red-500 text-white px-2 py-1 rounded">Borrar</button>
                                    <button onClick={() => destacarPelicula(p.codigo)} className="bg-yellow-500 px-2 py-1 rounded">Destacar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {mostrarModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white text-black p-6 rounded w-[90%] max-w-md">
                        <h2 className="text-xl font-bold mb-4">{editando ? "Editar película" : "Nueva película"}</h2>
                        <label>Código único</label>
                        <input value={codigo} onChange={(e) => setCodigo(e.target.value)} className="w-full border p-2 rounded mb-2" />
                        <label>Nombre de la película</label>
                        <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full border p-2 rounded mb-2" />
                        <label>Categoría</label>
                        <input value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Acción, Comedia..." className="w-full border p-2 rounded mb-2" />
                        <label>Descripción breve</label>
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="w-full border p-2 rounded mb-2"
                        />


                        <label>URL de la imagen</label>
                        <input
                            type="text"
                            value={imagen}
                            onChange={(e) => setImagen(e.target.value)}
                            placeholder="Pegá aquí el enlace de la imagen"
                            className="w-full border p-2 rounded mb-2"
                        />


                        <label className="flex gap-2 items-center">
                            <input type="checkbox" checked={publicado} onChange={(e) => setPublicado(e.target.checked)} />
                            Publicado
                        </label>
                        <div className="flex gap-2 mt-4">
                            <button onClick={guardarPelicula} className="bg-green-500 text-white px-4 py-2 rounded">Guardar</button>
                            <button onClick={() => setMostrarModal(false)} className="bg-gray-400 text-white px-4 py-2 rounded">Cancelar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminScreen;


