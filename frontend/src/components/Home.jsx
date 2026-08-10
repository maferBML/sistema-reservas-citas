function Home(){
    return (
        <div>
            <nav className="flex justiify-between iitems-center bg-white shadow p-4">
                <h1 className="text-x1 font-bold text-blue-600" >Lauri Crespos</h1>

                <div className="flex gap-2">
                    <button className="border border-blue-600 text-blue-600 py-2 px-4 rounded hover:bg-blue-50">
                        Inicar Seccion
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                        Registrar
                    </button>

                </div>
        </nav>

        <div className="flex flex-col items-center justify-center text-center p-20">
            <h2 className="text-3x1 font-bold text-blue-600 mb-4">
                Bienvendio A Nuestro Sistema De Reservas Maldita laura
            </h2>

            <p className="text-gray-600">
                Agenda Tus Citas Menos Con Laura
            </p>
        </div>
    </div>
    )
}
export default Home