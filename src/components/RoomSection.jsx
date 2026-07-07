import RoomCard from "./RoomCard";
import rooms from "../data/rooms";

function RoomSection() {
  return (
    <section
      id="rooms"
      className="py-20 bg-gray-50"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-12">

          <p className="text-blue-600 font-semibold mb-3">
            Our Rooms
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            ห้องพักของเรา
          </h2>

          <p className="text-gray-600 mt-4">
            เลือกห้องพักที่เหมาะกับความต้องการ
            พร้อมสิ่งอำนวยความสะดวกครบครัน
          </p>

        </div>


        {/* Room List */}
        <div className="grid md:grid-cols-3 gap-8">

          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default RoomSection;