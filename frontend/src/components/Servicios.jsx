function Servicios() 
{
    const servicios = [
        {
            nombre: "Definicion y Estilizado", precio: 40000, duracion: "1 hora", descripcion: "Técnicas con cepillos y geles para agrupar y fijar los rizos sin frizz."
        },
        {
            nombre: "Corte de Cabello", precio: 30000, duracion: "30 minutos", descripcion: "Corte de cabello para hombres y mujeres, adaptado a tu estilo y preferencias."
        },
        {
            nombre: "Hidratación y nutrición profunda", precio: 50000, duracion: "1 hora", descripcion: "Tratamientos intensivos para restaurar la salud y el brillo del cabello, utilizando productos de alta calidad."
        },    
        {
            nombre: "Desintoxicación capilar", precio: 60000, duracion: "2 horas", descripcion: "Tratamientos que eliminan toxinas y residuos acumulados en el cuero cabelludo, promoviendo un crecimiento saludable del cabello."
        },
        {
            nombre: "Asesoría de imagen y transición capilar", precio: 70000, duracion: "2 horas", descripcion: "Orientación profesional para elegir el estilo de cabello que mejor se adapte a tu rostro y personalidad, así como asesoramiento en la transición hacia un cabello más saludable."
        }
    ]

    return (
        <div>
            <h1 className = "text-4xl font-bold mb-52 text-blue-600 text-center mt-10">
                Servicios Disponibles
            </h1>
            
            
            <div className="flex flex-wrap justify-center gap-4">
                
                {servicios.map((servicio) => (
                    <div className="flex w-60 w-72" key={servicio.nombre}>
                        <div className="bg-gray-100 p-4 rounded mb-4">
                            <h2 className="text-blue-600 text-center">{servicio.nombre}</h2> 
                            <p>Precio: {servicio.precio}</p> 
                            <p>Duración: {servicio.duracion}</p>
                            <p>Descripción: {servicio.descripcion}</p>
                            <button className=" block mx-auto bg-blue-600 hover:bg-blue-700 text-white py-3 px-1 rounded mt-2">Reservar</button>
                        </div>
                    </div>
                ))
            }
            </div>
        </div>
    )

}

export default Servicios

