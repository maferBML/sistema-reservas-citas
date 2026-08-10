function Reservas(){
    return(
        <div className = "flex items-center justify-center min-h-screen bg-gray-100">
            <div className = "bg-white p-8 rounded shadow-md w-80">

                <h1 className = "text-2x1 font-bold mb-4 text-blue-600 text center">
                    Selecciona Tu Cita, solo no te llamnes laura
                </h1>

                <label className = "block mb-2 text-sm">Fecha</label>
                <input type = "date" className = "w-full border rounded p-2 mb-4 " />

                <label className = "block mb-2 text-sm" >Hora</label>
                <input type = "Time" className = "w-full border rounded p-2 mb-4" />

                <button className = "bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded w-full" >Confirma tu cita</button>
                    
                    
            </div>
        </div>
    )
}
export default Reservas