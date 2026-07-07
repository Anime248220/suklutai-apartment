function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>


      <div className="relative z-10 text-center text-white px-6 max-w-4xl">

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          สุขฤทัย อพาร์ตเมนต์
          <br />
          Suklutai Apartment
        </h1>


        <p className="text-lg md:text-xl mb-8 text-gray-200">
          ห้องพักสะอาด สะดวกสบาย
          <br />
          พร้อมสิ่งอำนวยความสะดวกครบครัน
          <br />
          ตั้งอยู่ใจกลางบางคล้า จังหวัดฉะเชิงเทรา
        </p>


        <p className="mb-8 text-gray-300">
          95 ถนนราษฎรอุทิศ
          <br />
          ตำบลบางคล้า อำเภอบางคล้า
          <br />
          จังหวัดฉะเชิงเทรา 24110
        </p>


        <div className="flex justify-center gap-4 flex-wrap">

          <a
            href="#rooms"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            ดูห้องพัก
          </a>


          <a
            href="#contact"
            className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
          >
            ติดต่อเรา
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;