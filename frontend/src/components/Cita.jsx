function Cita() {
    return (
        <div>
            <h1 className="text-4xl font-bold mb-16 text-blue-600 text-center mt-10">
                Registro de Citas
            </h1>
            <div className="flex flex-wrap justify-center gap-4 min-h-screen bg-gray-100">
                <div className="bg-white p-60 rounded shadow-md w-60">
                    <h2 className="text-2xl font-bold mb-4 text-blue-600 text-center">
                        Citas pendientes
                    </h2>
                </div>

                <div className="bg-white p-60 rounded shadow-md w-80">
                    <h2 className="text-2xl font-bold mb-4 text-blue-600 text-center-uppercase">
                        Citas realizadas
                    </h2>
                </div>
            </div>
        </div>
    )
}

export default Cita