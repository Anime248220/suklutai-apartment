function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={room.image}
        alt={room.name}
        className="w-full h-64 object-cover"
      />


      <div className="p-6">

        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          {room.name}
        </h3>


        <p className="text-gray-600 mb-2">
          ขนาด: {room.size}
        </p>


        <p className="text-blue-600 font-semibold mb-4">
          {room.price}
        </p>


        <ul className="text-gray-600 space-y-2 mb-6">

          {room.facilities.map((item, index) => (
            <li key={index}>
              ✓ {item}
            </li>
          ))}

        </ul>


        <a
          href="#contact"
          className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          สอบถามห้องพัก
        </a>

      </div>

    </div>
  );
}

export default RoomCard;