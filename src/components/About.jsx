function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
              alt="Suklutai Apartment"
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
          </div>


          {/* Content */}
          <div>

            <p className="text-blue-600 font-semibold mb-3">
              About Us
            </p>


            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              สุขฤทัย อพาร์ตเมนต์
              <br />
              Suklutai Apartment
            </h2>


            <p className="text-gray-600 leading-relaxed mb-6">
              สุขฤทัย อพาร์ตเมนต์ ให้บริการห้องพักสำหรับผู้ที่ต้องการ
              ที่พักอาศัยที่สะดวกสบายในพื้นที่บางคล้า จังหวัดฉะเชิงเทรา
              พร้อมสิ่งอำนวยความสะดวกที่ตอบโจทย์การพักอาศัยระยะยาว
            </p>


            <p className="text-gray-600 leading-relaxed mb-8">
              ตั้งอยู่บนถนนราษฎรอุทิศ เดินทางสะดวก
              ใกล้แหล่งชุมชน เหมาะสำหรับนักศึกษา
              พนักงานบริษัท และผู้ที่ต้องการความเป็นส่วนตัว
            </p>


            {/* Highlight */}
            <div className="grid grid-cols-2 gap-4">

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-600">
                  24/7
                </h3>
                <p className="text-gray-600">
                  ความปลอดภัย
                </p>
              </div>


              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-600">
                  WiFi
                </h3>
                <p className="text-gray-600">
                  อินเทอร์เน็ตความเร็วสูง
                </p>
              </div>


              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-600">
                  CCTV
                </h3>
                <p className="text-gray-600">
                  ระบบรักษาความปลอดภัย
                </p>
              </div>


              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-600">
                  Parking
                </h3>
                <p className="text-gray-600">
                  ที่จอดรถสะดวก
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;