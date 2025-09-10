export default function Card( {imagen, titulo, descripcion, onClick }) {

    return (

        <div onClick={onClick} className="bg-white p-4 rounded-lg shadow-md max-w-sm mx-auto  overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300">
          <img className="w-full h-48 object-cover"
          src={imagen}
           alt="Card image"/>
             <div className="p-4">
            <h1 className="text-lg font-semibold">{titulo}</h1>

            <p className="text-gray-600">{descripcion}</p>
        </div>
         </div>
    )
}
          