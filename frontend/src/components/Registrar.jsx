function Registrar() {
    return(
        <div className = "flex items-center justify-center min-h-screen bg-gray-100">
            <div className = "bg-white p-8 rounded shadow-md w-80">
                <h1 className = "text-2x1 font-bold mb-4 text-blue-600 text-center">
                    Registrar Usuario
                </h1>
                
                <label className = "block mb-2 text-sm">Nombre</label>
                <input type = "text" className = "w-full border rounded p-2 mb-4" />

                <label className = "block mb-2 text-sm">Correo </label>
                <input type = "email" className = "w-full border rounded p-2 mb-4" />
                
                <label className = "block mb-2 text-sm">Contraseña</label>
                <input type = "password" className = "w-full border rounded p-2 mb-4" />

                <label className = "block mb-2 text-sm">Confirmar Contraseña</label>
                <input type = "password" className = "w-full border rounded p-2 mb-4" />

                <button className = "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full">
                    Registrar
                </button>

            </div>
        </div>
    )
}
export default Registrar