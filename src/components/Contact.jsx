function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">

          <p className="text-blue-600 font-semibold mb-3">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            ติดต่อสุขฤทัย อพาร์ตเมนต์
          </h2>

          <p className="text-gray-600 mt-4">
            สอบถามห้องพักและรายละเอียดเพิ่มเติมได้ทันที
          </p>

        </div>


        <div className="grid md:grid-cols-2 gap-10">


          {/* Contact Information */}
          <div className="bg-gray-50 rounded-2xl p-8">

            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Suklutai Apartment
            </h3>


            <div className="space-y-5 text-gray-600">


              <div>
                <p className="font-semibold text-gray-800">
                  📍 ที่อยู่
                </p>

                <p>
                  95 ถนนราษฎรอุทิศ
                  <br />
                  ตำบลบางคล้า อำเภอบางคล้า
                  <br />
                  จังหวัดฉะเชิงเทรา 24110
                </p>
              </div>



              <div>
                <p className="font-semibold text-gray-800">
                  📞 โทรศัพท์
                </p>

                <a
                  href="tel:0863307368"
                  className="text-blue-600 hover:underline"
                >
                  086-330-7368
                </a>

              </div>



              <div>
                <p className="font-semibold text-gray-800">
                  💬 LINE
                </p>

                <p>
                  @suklutai
                </p>

              </div>


            </div>



            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">


              {/* LINE Button */}
              <a
                href="https://line.me/R/ti/p/@suklutai"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                💬 ติดต่อผ่าน LINE
              </a>



              {/* Phone Button */}
              <a
                href="tel:0863307368"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                📞 โทรสอบถาม
              </a>


            </div>

          </div>



          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg min-h-[400px]">

            <iframe
              title="Suklutai Apartment Map"
              src="https://www.google.com/maps?q=95%20ถนนราษฎรอุทิศ%20บางคล้า%20ฉะเชิงเทรา&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                minHeight: "400px"
              }}
              loading="lazy"
            />

          </div>


        </div>

      </div>

    </section>
  );
}

export default Contact;