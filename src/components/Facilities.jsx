const facilities = [
  {
    icon: "📶",
    title: "Free WiFi",
    description: "อินเทอร์เน็ตความเร็วสูง พร้อมใช้งาน"
  },
  {
    icon: "🚗",
    title: "Parking",
    description: "มีที่จอดรถสำหรับผู้พักอาศัย"
  },
  {
    icon: "📹",
    title: "CCTV Security",
    description: "ระบบกล้องวงจรปิด เพิ่มความปลอดภัย"
  },
  {
    icon: "🔑",
    title: "Key Card",
    description: "ระบบเข้า-ออกอาคารด้วยคีย์การ์ด"
  },
  {
    icon: "❄️",
    title: "Air Conditioner",
    description: "ห้องพักพร้อมเครื่องปรับอากาศ"
  },
  {
    icon: "🧺",
    title: "Laundry",
    description: "บริการซักผ้าเพื่อความสะดวก"
  }
];


function Facilities() {
  return (
    <section
      id="facilities"
      className="py-20 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">

          <p className="text-blue-600 font-semibold mb-3">
            Facilities
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            สิ่งอำนวยความสะดวก
          </h2>

          <p className="text-gray-600 mt-4">
            ครบครัน เพื่อความสะดวกสบายในการพักอาศัย
          </p>

        </div>


        {/* Facilities List */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          {facilities.map((item, index) => (

            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition"
            >

              <div className="text-5xl mb-5">
                {item.icon}
              </div>


              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>


              <p className="text-gray-600">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Facilities;